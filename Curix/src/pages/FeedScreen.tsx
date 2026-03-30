import { useState, useEffect, useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, Search, Zap,
  Cpu, Briefcase, Palette, Trophy, Tv, Sparkles,
  ChevronRight, Mic
} from 'lucide-react'
import { useSearchHistory } from '../hooks/useSearchHistory'
import { usePersonalization } from '../hooks/usePersonalization'
import {
  type Category, type CurixArticle, type PersonalizedArticle,
  getPopularArticles, getPersonalizedFeed
} from '../data/curixContent'

/* ────────────────────────────────────────────
   카테고리 정의 + 틴트 매핑
   ──────────────────────────────────────────── */
const CATEGORIES: Category[] = ['테크 & 과학', '비즈니스', '예술 & 문화', '스포츠', '엔터테인먼트']

const CATEGORY_META: Record<Category, { icon: typeof Cpu; tint: string; color: string }> = {
  '테크 & 과학': { icon: Cpu, tint: 'card-tint-blue', color: 'text-blue-400' },
  '비즈니스': { icon: Briefcase, tint: 'card-tint-green', color: 'text-emerald-400' },
  '예술 & 문화': { icon: Palette, tint: 'card-tint-purple', color: 'text-violet-400' },
  '스포츠': { icon: Trophy, tint: 'card-tint-amber', color: 'text-amber-400' },
  '엔터테인먼트': { icon: Tv, tint: 'card-tint-red', color: 'text-rose-400' },
}

const LEVEL_COLORS: Record<number, { bg: string; text: string; label: string }> = {
  1: { bg: 'bg-blue-100', text: 'text-blue-600', label: '관심사 기반' },
  2: { bg: 'bg-emerald-100', text: 'text-emerald-600', label: '클릭 기반 추천' },
  3: { bg: 'bg-amber-100', text: 'text-amber-600', label: '행동 패턴 분석' },
  4: { bg: 'bg-violet-100', text: 'text-violet-600', label: '맞춤 최적화' },
}

/* ────────────────────────────────────────────
   시간 표기 헬퍼
   ──────────────────────────────────────────── */
function getGreeting() {
  const h = new Date().getHours()
  if (h < 6) return '좋은 밤이에요'
  if (h < 12) return '좋은 아침이에요'
  if (h < 18) return '좋은 오후에요'
  return '좋은 저녁이에요'
}

/* ────────────────────────────────────────────
   메인 컴포넌트
   ──────────────────────────────────────────── */
export default function FeedScreen() {
  const [searchInput, setSearchInput] = useState('')
  const [liked] = useState<Set<string>>(new Set())
  const navigate = useNavigate()
  const { history } = useSearchHistory()
  const personalization = usePersonalization()
  const level = personalization.getPersonalizationLevel()
  const context = personalization.getCurrentContext()

  const handleSearch = () => {
    if (!searchInput.trim()) return
    personalization.trackSearch(searchInput.trim())
    navigate(`/create?q=${encodeURIComponent(searchInput.trim())}`)
  }

  /* ── 피드 데이터 ── */
  const userTags = [
    ...personalization.behavior.interests,
    ...history.flatMap(item => item.letter?.topic_tags || item.topics || []),
  ]
  const uniqueTags = [...new Set(userTags)]

  const personalizedFeed = useMemo<PersonalizedArticle[]>(() => {
    return getPersonalizedFeed(
      uniqueTags,
      {
        clickedCategories: personalization.behavior.clickedCategories,
        behaviorType: personalization.behavior.preferredReadingStyle || 'quick-scan',
        currentIntent: personalization.behavior.recentSearches[0],
        currentContext: context,
      },
      8
    )
  }, [uniqueTags, personalization.behavior, context])

  /* 카테고리별 섹션 데이터 */
  const categorySections = useMemo(() => {
    return CATEGORIES.map(cat => ({
      category: cat,
      articles: getPopularArticles(cat, 10),
    })).filter(s => s.articles.length > 0)
  }, [])

  const handleCardClick = (article: CurixArticle) => {
    personalization.trackClick(article.id, article.category)
    navigate(`/article/${article.id}`)
  }


  return (
    <div className="relative bg-[#f5f5f5] min-h-screen pb-24 sm:pb-12">

      {/* ═══ 인사말 헤더 ═══ */}
      <div className="pt-16 sm:pt-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight text-zinc-900 leading-tight">
            길동님, {getGreeting()}
          </h1>
        </div>
        {uniqueTags.length > 0 && (
          <p className="text-[12px] sm:text-[13px] text-zinc-400 mb-3 sm:mb-4">{uniqueTags.slice(0, 3).join(' · ')}</p>
        )}
        {uniqueTags.length === 0 && <div className="mb-3 sm:mb-4" />}

        {/* ═══ 검색 바 (인사말 바로 아래) ═══ */}
        <div className="flex items-center bg-white rounded-2xl border border-zinc-200/80 shadow-sm overflow-hidden mb-5 sm:mb-6">
          <div className="flex-1 flex items-center px-4">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSearch() }}
              placeholder="어떤 주제로 브리프를 만들까요?"
              className="flex-1 px-3 py-3 sm:py-3.5 bg-transparent text-[14px] sm:text-[15px] placeholder:text-zinc-400 outline-none"
            />
          </div>
          {searchInput.trim() && (
            <button onClick={handleSearch}
              className="mr-2 h-9 px-4 bg-zinc-900 text-white text-[13px] font-semibold rounded-xl flex items-center gap-1.5 hover:bg-zinc-800 active:scale-[0.97] transition-all shrink-0">
              만들기 <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ═══ 개인화 피드 섹션 (Particle: 가로 캐러셀) ═══ */}
      {personalizedFeed.length > 0 && (
        <FeedSection
          title="맞춤 추천"
          subtitle={`${LEVEL_COLORS[level].label} · ${uniqueTags.slice(0, 2).join(', ')} 관심사 반영`}
          icon={<Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />}
        >
          <Carousel>
            {personalizedFeed.map((article) => (
              <ParticleCard
                key={article.id}
                article={article}
                isPersonalized

                liked={liked.has(article.id)}

                onClick={() => handleCardClick(article)}

              />
            ))}
          </Carousel>
        </FeedSection>
      )}

      {/* ═══ 카테고리별 섹션들 (Particle: 각 섹션 = 제목 + 가로 캐러셀) ═══ */}
      {categorySections.map(({ category, articles }) => {
        const meta = CATEGORY_META[category]
        const Icon = meta.icon
        return (
          <FeedSection
            key={category}
            title={category}
            subtitle={`${articles.length}개의 브리프`}
            icon={<Icon className="w-5 h-5 sm:w-6 sm:h-6" />}
            iconColor={meta.color}
          >
            <Carousel>
              {articles.map((article) => (
                <ParticleCard
                  key={article.id}
                  article={article}
  
                  liked={liked.has(article.id)}
  
                  onClick={() => handleCardClick(article)}
                />
              ))}
            </Carousel>
          </FeedSection>
        )
      })}
    </div>
  )
}

/* ────────────────────────────────────────────
   섹션 래퍼 (Particle: 제목 + 설명 + 아이콘)
   ──────────────────────────────────────────── */
function FeedSection({ title, subtitle, icon, iconColor, children }: {
  title: string
  subtitle: string
  icon: React.ReactNode
  iconColor?: string
  children: React.ReactNode
}) {
  return (
    <section className="mb-6 sm:mb-8 max-w-5xl mx-auto">
      <div className="px-4 sm:px-6 flex items-start justify-between mb-3 sm:mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h2 className="text-[20px] sm:text-[24px] font-bold tracking-tight text-zinc-900">{title}</h2>
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-zinc-400" />
          </div>
          <p className="text-[13px] sm:text-[14px] text-zinc-400 mt-0.5 line-clamp-2">{subtitle}</p>
        </div>
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-zinc-100 flex items-center justify-center shrink-0 ml-4 ${iconColor || 'text-zinc-400'}`}>
          {icon}
        </div>
      </div>
      {children}
    </section>
  )
}

/* ────────────────────────────────────────────
   가로 캐러셀 + 페이지네이션 도트
   ──────────────────────────────────────────── */
function Carousel({ children }: { children: React.ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const isDraggingRef = useRef(false)
  const dragState = useRef({ startX: 0, scrollLeft: 0, isDown: false })
  const items = Array.isArray(children) ? children : [children]
  const count = items.length

  // 스크롤 인덱스 추적
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onScroll = () => {
      const cards = Array.from(el.children).filter(c => !c.getAttribute('aria-hidden'))
      if (cards.length === 0) return
      const cardWidth = cards[0].clientWidth
      const gap = 12
      const spacerWidth = el.children[0]?.getAttribute('aria-hidden') ? el.children[0].clientWidth : 0
      const scrollPos = el.scrollLeft - spacerWidth + gap
      const idx = Math.max(0, Math.round(scrollPos / (cardWidth + gap)))
      setActiveIndex(Math.min(idx, cards.length - 1))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [count])

  // 웹 마우스 드래그 스크롤
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const onMouseDown = (e: MouseEvent) => {
      dragState.current = { startX: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft, isDown: true }
      el.style.cursor = 'grabbing'
    }
    const onMouseUp = () => {
      dragState.current.isDown = false
      el.style.cursor = 'grab'
      setTimeout(() => { isDraggingRef.current = false }, 50)
    }
    const onMouseMove = (e: MouseEvent) => {
      if (!dragState.current.isDown) return
      e.preventDefault()
      isDraggingRef.current = true
      const x = e.pageX - el.offsetLeft
      const walk = (x - dragState.current.startX) * 1.5
      el.scrollLeft = dragState.current.scrollLeft - walk
    }
    const onMouseLeave = () => {
      dragState.current.isDown = false
      el.style.cursor = 'grab'
    }
    el.style.cursor = 'grab'
    el.addEventListener('mousedown', onMouseDown)
    el.addEventListener('mouseup', onMouseUp)
    el.addEventListener('mousemove', onMouseMove)
    el.addEventListener('mouseleave', onMouseLeave)
    return () => {
      el.removeEventListener('mousedown', onMouseDown)
      el.removeEventListener('mouseup', onMouseUp)
      el.removeEventListener('mousemove', onMouseMove)
      el.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  const scrollToIndex = (idx: number) => {
    const el = scrollRef.current
    if (!el) return
    const cards = Array.from(el.children).filter(c => !c.getAttribute('aria-hidden'))
    if (!cards[idx]) return
    const card = cards[idx] as HTMLElement
    el.scrollTo({ left: card.offsetLeft - 16, behavior: 'smooth' })
  }

  return (
    <div>
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto no-scrollbar select-none"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        <div className="shrink-0 w-4 sm:w-6 -mr-3" aria-hidden="true" />
        {children}
        <div className="shrink-0 w-4 sm:w-6 -ml-3" aria-hidden="true" />
      </div>
      {/* 페이지네이션 도트 */}
      {count > 1 && (
        <div className="flex justify-center gap-1.5 mt-3 sm:mt-4">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`rounded-full transition-all ${
                i === activeIndex
                  ? 'w-2 h-2 bg-zinc-800'
                  : 'w-1.5 h-1.5 bg-zinc-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/* ────────────────────────────────────────────
   Particle 스타일 뉴스 카드
   - 큰 이미지 배경 + 하단 그라데이션
   - ⚡ 시간 · N ARTICLES
   - 볼드 헤드라인 (키워드 하이라이트)
   - 설명 텍스트
   - clips 배지
   ──────────────────────────────────────────── */
function ParticleCard({ article, isPersonalized, liked, onClick }: {
  article: CurixArticle | PersonalizedArticle
  isPersonalized?: boolean
  liked: boolean
  onClick: () => void
}) {
  const meta = CATEGORY_META[article.category]
  const hasReason = isPersonalized && 'recommendationReason' in article
  const reason = hasReason ? (article as PersonalizedArticle).recommendationReason : null

  // 첫 번째 태그를 하이라이트 키워드로 사용
  const highlightTag = article.tags[0] || ''
  const headline = highlightKeyword(article.title, highlightTag, meta.color)

  return (
    <div className="w-[calc(100vw-56px)] sm:w-[380px] lg:w-[420px] shrink-0" style={{ scrollSnapAlign: 'center' }} onClick={onClick}>
      <div className="particle-card cursor-pointer group relative">
        {/* 이미지 배경 */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[3/4]">
          <img
            src={article.thumbnail}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
          />
          {/* 그라데이션 오버레이 + 틴트 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
          <div className={`absolute inset-0 ${meta.tint}`} />

          {/* Popular 배지 */}
          {article.popularity >= 80 && (
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-[11px] font-semibold text-white">
                <span className="text-orange-400">🔥</span> Popular
              </span>
            </div>
          )}

          {/* 하단 콘텐츠 (이미지 위) */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
            {/* ⚡ 시간 · N ARTICLES */}
            <div className="flex items-center gap-1.5 mb-2.5 sm:mb-3">
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/80" />
              <span className="text-[11px] sm:text-[12px] text-white/70 font-medium">{article.publishedAt}</span>
              <span className="text-[11px] sm:text-[12px] text-white/40">·</span>
              <span className="text-[11px] sm:text-[12px] text-white/70 font-medium tracking-wide">{article.viewCount.toLocaleString()} ARTICLES</span>
              {reason && (
                <>
                  <span className="text-[11px] sm:text-[12px] text-white/40">·</span>
                  <span className={`text-[10px] sm:text-[11px] font-bold ${meta.color}`}>Lv.{reason.primaryLevel}</span>
                </>
              )}
            </div>

            {/* 헤드라인 (키워드 하이라이트) */}
            <h3 className="text-[20px] sm:text-[22px] font-extrabold text-white leading-[1.2] mb-2 sm:mb-2.5 tracking-tight">
              {headline}
            </h3>

            {/* 설명 */}
            <p className="text-[13px] sm:text-[14px] text-white/60 leading-relaxed line-clamp-2 mb-3">
              {article.summary}
            </p>

            {/* clips 배지 */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-[11px] font-medium text-white/80 border border-white/10">
                <Mic className="w-3 h-3" /> {article.tags.length} clips
              </span>
              {liked && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-indigo-500/20 backdrop-blur-sm text-[11px] font-medium text-indigo-300 border border-indigo-400/20">
                  ♥ 유용해요
                </span>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

/* ────────────────────────────────────────────
   키워드 하이라이트 (Particle: 엔터티 컬러)
   ──────────────────────────────────────────── */
function highlightKeyword(title: string, keyword: string, colorClass: string): React.ReactNode {
  if (!keyword || !title.includes(keyword)) {
    // 제목의 첫 2~3 단어를 하이라이트
    const words = title.split(' ')
    if (words.length <= 2) return <>{title}</>
    const highlighted = words.slice(0, 2).join(' ')
    const rest = words.slice(2).join(' ')
    return (
      <>
        <span className={colorClass}>{highlighted}</span>{' '}{rest}
      </>
    )
  }
  const idx = title.indexOf(keyword)
  const before = title.slice(0, idx)
  const match = title.slice(idx, idx + keyword.length)
  const after = title.slice(idx + keyword.length)
  return (
    <>
      {before}<span className={colorClass}>{match}</span>{after}
    </>
  )
}

/* ────────────────────────────────────────────
   콘텐츠 요약
   ──────────────────────────────────────────── */
