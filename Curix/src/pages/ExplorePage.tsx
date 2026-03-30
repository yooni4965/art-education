import { useState, useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  TrendingUp, Users, Clock, Flame, Crown, Zap, Mic,
  UserPlus, UserCheck, ChevronRight, ArrowUpRight
} from 'lucide-react'
import { feedPosts, type FeedPost } from '../data/feedPosts'
import { curixArticles, getPopularArticles, type CurixArticle } from '../data/curixContent'
import { useSubscription } from '../hooks/useSubscription'

/* ────────────────────────────────────────────
   크리에이터 프로필
   ──────────────────────────────────────────── */
interface Creator {
  name: string
  personaType: string
  topics: string[]
  totalSubscribers: number
  briefingCount: number
  posts: FeedPost[]
  weeklyGrowth: number
}

const GROWTH_DATA: Record<string, number> = {
  '김태영': 312, '김도현': 187, '이서진': 145, '이준호': 98,
  '박지원': 76, '최민수': 64, '정하은': 53, '한소영': 41,
}

const AVATAR_COLORS = [
  'bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500',
  'bg-violet-500', 'bg-cyan-500', 'bg-pink-500', 'bg-teal-500',
]

function avatarColor(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h)
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length]
}

function buildCreators(): Creator[] {
  const map = new Map<string, Creator>()
  for (const post of feedPosts) {
    const c = map.get(post.userName)
    if (c) {
      c.totalSubscribers += post.subscriberCount
      c.briefingCount += 1
      c.posts.push(post)
      for (const t of post.topics) if (!c.topics.includes(t)) c.topics.push(t)
    } else {
      map.set(post.userName, {
        name: post.userName, personaType: post.personaType,
        topics: [...post.topics], totalSubscribers: post.subscriberCount,
        briefingCount: 1, posts: [post],
        weeklyGrowth: GROWTH_DATA[post.userName] || Math.floor(Math.random() * 80) + 20,
      })
    }
  }
  return [...map.values()].sort((a, b) => b.totalSubscribers - a.totalSubscribers)
}

/* ────────────────────────────────────────────
   FeedScreen 동일: 섹션 래퍼
   ──────────────────────────────────────────── */
function FeedSection({ title, subtitle, icon, iconColor, children }: {
  title: string; subtitle: string; icon: React.ReactNode; iconColor?: string; children: React.ReactNode
}) {
  return (
    <section className="mb-6 sm:mb-8 max-w-5xl mx-auto pt-6 sm:pt-8 border-t border-zinc-200/60 first:border-t-0 first:pt-0">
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
   FeedScreen 동일: 가로 캐러셀 + 페이지네이션 도트
   ──────────────────────────────────────────── */
function Carousel({ children, onIndexChange }: { children: React.ReactNode; onIndexChange?: (index: number) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const isDraggingRef = useRef(false)
  const dragState = useRef({ startX: 0, scrollLeft: 0, isDown: false })
  const items = Array.isArray(children) ? children : [children]
  const count = items.length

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
      const newIndex = Math.min(idx, cards.length - 1)
      setActiveIndex(newIndex)
      onIndexChange?.(newIndex)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [count])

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
      el.scrollLeft = dragState.current.scrollLeft - (e.pageX - el.offsetLeft - dragState.current.startX) * 1.5
    }
    const onMouseLeave = () => { dragState.current.isDown = false; el.style.cursor = 'grab' }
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
    el.scrollTo({ left: (cards[idx] as HTMLElement).offsetLeft - 16, behavior: 'smooth' })
  }

  return (
    <div>
      <div ref={scrollRef} className="flex gap-2.5 overflow-x-auto no-scrollbar select-none"
        style={{ scrollSnapType: 'x mandatory' }}>
        <div className="shrink-0 w-4 sm:w-6 -mr-3" aria-hidden="true" />
        {children}
        <div className="shrink-0 w-4 sm:w-6 -ml-3" aria-hidden="true" />
      </div>
      {count > 1 && (
        <div className="flex justify-center gap-1.5 mt-3 sm:mt-4">
          {Array.from({ length: count }).map((_, i) => (
            <button key={i} onClick={() => scrollToIndex(i)}
              className={`rounded-full transition-all ${i === activeIndex ? 'w-2 h-2 bg-zinc-800' : 'w-1.5 h-1.5 bg-zinc-300'}`} />
          ))}
        </div>
      )}
    </div>
  )
}

/* ────────────────────────────────────────────
   넷플릭스 TOP 10 스타일 인기 카드 (curixArticles 기반)
   ──────────────────────────────────────────── */
function RankParticleCard({ article, rank }: { article: CurixArticle; rank: number }) {
  return (
    <div className="shrink-0 flex items-end" style={{ scrollSnapAlign: 'center' }}>
      <span
        className="font-black italic leading-none select-none shrink-0"
        style={{
          fontSize: '140px',
          marginRight: '-16px',
          zIndex: 5,
          color: '#ffffff',
          letterSpacing: '-0.05em',
          filter: 'drop-shadow(2px 4px 12px rgba(0,0,0,0.5))',
        }}
      >
        {rank}
      </span>

      <Link to={`/article/${article.id}`} className="block relative">
        <div className="particle-card cursor-pointer group relative w-[calc(100vw-120px)] sm:w-[260px] lg:w-[300px]">
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden">
            <img src={article.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5" />
            <div className="absolute inset-0 card-tint-blue" />

            {article.popularity >= 80 && (
              <div className="absolute top-2.5 right-2.5 z-10">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/60 backdrop-blur-sm text-[10px] font-semibold text-white">
                  <Flame className="w-3 h-3" /> Popular
                </span>
              </div>
            )}

            <div className="absolute bottom-0 right-0 p-3 sm:p-3.5 z-10 text-right" style={{ left: '40%' }}>
              <h3 className="text-[14px] sm:text-[15px] font-extrabold text-white leading-[1.2] mb-1 tracking-tight line-clamp-2">
                {article.title}
              </h3>
              <div className="flex items-center justify-end gap-1.5 text-[10px] sm:text-[11px] text-white/60">
                <span>{article.viewCount.toLocaleString()} views</span>
                <span className="text-white/30">·</span>
                <span>{article.readingTime}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

/* ────────────────────────────────────────────
   급상승 Particle 카드 (curixArticles 기반, orange 틴트)
   ──────────────────────────────────────────── */
function TrendingParticleCard({ article }: { article: CurixArticle }) {
  const words = article.title.split(' ')
  const headline = words.length <= 2
    ? <>{article.title}</>
    : <><span className="text-orange-400">{words.slice(0, 2).join(' ')}</span>{' '}{words.slice(2).join(' ')}</>

  return (
    <div className="w-[calc(100vw-56px)] sm:w-[380px] lg:w-[420px] shrink-0" style={{ scrollSnapAlign: 'center' }}>
      <Link to={`/article/${article.id}`}>
        <div className="particle-card cursor-pointer group relative">
          <div className="relative w-full aspect-[4/5] sm:aspect-[3/4]">
            <img src={article.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
            <div className="absolute inset-0 card-tint-amber" />

            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-500/70 backdrop-blur-sm text-[11px] font-bold text-white">
                <Flame className="w-3 h-3" /> 급상승
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/60 backdrop-blur-sm text-[11px] font-bold text-white">
                <ArrowUpRight className="w-3 h-3" /> +{article.viewCount > 10000 ? Math.floor(article.viewCount / 50) : Math.floor(article.viewCount / 30)}
              </span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
              <div className="flex items-center gap-1.5 mb-2.5 sm:mb-3">
                <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/80" />
                <span className="text-[11px] sm:text-[12px] text-white/70 font-medium">{article.publishedAt}</span>
                <span className="text-[11px] text-white/40">·</span>
                <span className="text-[11px] sm:text-[12px] text-white/70 font-medium">{article.viewCount.toLocaleString()} views</span>
              </div>

              <h3 className="text-[20px] sm:text-[22px] font-extrabold text-white leading-[1.2] mb-2 sm:mb-2.5 tracking-tight">
                {headline}
              </h3>
              <p className="text-[13px] sm:text-[14px] text-white/60 leading-relaxed line-clamp-2 mb-3">
                {article.summary}
              </p>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-[11px] font-medium text-white/80 border border-white/10">
                  <Mic className="w-3 h-3" /> {article.readingTime}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-[11px] font-medium text-white/80 border border-white/10">
                  {article.category}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

/* ────────────────────────────────────────────
   주제 필터
   ──────────────────────────────────────────── */
const TOPIC_TABS = ['전체', '테크', '비즈니스', '금융', '커리어', '디자인'] as const

function matchTopic(topics: string[], tab: string): boolean {
  if (tab === '전체') return true
  const map: Record<string, string[]> = {
    '테크': ['테크', 'AI', '개발', '규제'],
    '비즈니스': ['스타트업', '투자', '비즈니스', '마케팅', '그로스', '브랜딩'],
    '금융': ['핀테크', '금융', '투자', '경제', '글로벌'],
    '커리어': ['커리어', '개발'],
    '디자인': ['디자인', 'UX', '프로덕트'],
  }
  return topics.some(t => (map[tab] || []).includes(t))
}

/* ────────────────────────────────────────────
   메인 컴포넌트
   ──────────────────────────────────────────── */
type Period = '이번 주' | '이번 달' | '전체'

export default function ExplorePage() {
  const [period, setPeriod] = useState<Period>('이번 주')
  const [topicTab, setTopicTab] = useState<string>('전체')
  const [activeRankIndex, setActiveRankIndex] = useState(0)
  const { toggle, isSubscribed } = useSubscription()

  const creators = useMemo(() => buildCreators(), [])

  // 인기 TOP: curixArticles 기반 popularity 정렬
  const rankedArticles = useMemo(() => {
    return getPopularArticles(undefined, 10)
  }, [])

  // 급상승: 최근 발행 + viewCount 높은 순
  const trendingArticles = useMemo(() => {
    return [...curixArticles]
      .sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
      .filter(a => a.viewCount > 5000)
      .slice(0, 6)
  }, [])

  const topicCreators = useMemo(() => {
    return topicTab === '전체' ? creators : creators.filter(c => matchTopic(c.topics, topicTab))
  }, [topicTab, creators])

  // 주제별 브리핑: curixArticles 기반
  const topicArticles = useMemo(() => {
    const catMap: Record<string, string> = {
      '전체': '', '테크': '테크 & 과학', '비즈니스': '비즈니스',
      '금융': '비즈니스', '커리어': '테크 & 과학', '디자인': '예술 & 문화',
    }
    const cat = catMap[topicTab]
    if (!cat) return curixArticles.slice(0, 5)
    return curixArticles.filter(a => a.category === cat).slice(0, 5)
  }, [topicTab])

  const subscribedCreators = creators.filter(c => isSubscribed(c.name))

  return (
    <div className="relative bg-[#f0f2f5] min-h-screen pb-24 sm:pb-12">

      {/* ═══ A: Hero ═══ */}
      <div className="pt-16 sm:pt-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight text-zinc-900 leading-tight mb-1">
          지금 인기 있는 브리핑
        </h1>
        <p className="text-[12px] sm:text-[13px] text-zinc-400 mb-4">
          다른 사람들은 어떤 브리핑을 구독하고 있을까요?
        </p>
        <div className="flex bg-zinc-200/60 rounded-lg p-0.5 w-fit mb-6">
          {(['이번 주', '이번 달', '전체'] as Period[]).map(p => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`px-3.5 py-1.5 rounded-md text-[12px] sm:text-[13px] font-medium transition-all ${
                period === p ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500'
              }`}>{p}</button>
          ))}
        </div>
      </div>

      {/* ═══ F: 내가 구독 중 ═══ */}
      {subscribedCreators.length > 0 && (
        <FeedSection title="내가 구독 중" subtitle={`${subscribedCreators.length}명의 크리에이터`}
          icon={<UserCheck className="w-5 h-5 sm:w-6 sm:h-6" />} iconColor="text-amber-400">
          <div className="px-4 sm:px-6">
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 mb-3">
              {subscribedCreators.map(c => (
                <div key={c.name} className="flex flex-col items-center gap-1.5 shrink-0">
                  <div className={`w-14 h-14 rounded-full ${avatarColor(c.name)} flex items-center justify-center text-white text-[18px] font-bold ring-2 ring-amber-400 ring-offset-2 ring-offset-[#f5f5f5]`}>
                    {c.name.charAt(0)}
                  </div>
                  <span className="text-[11px] text-zinc-600 font-medium">{c.name}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {subscribedCreators.flatMap(c => c.posts.slice(0, 1)).slice(0, 3).map(post => (
                <Link key={post.id} to={`/post/${post.id}`}
                  className="flex items-center gap-3 p-3 bg-white rounded-xl border border-zinc-200/80 hover:shadow-sm transition-all">
                  <div className={`w-9 h-9 rounded-full ${avatarColor(post.userName)} flex items-center justify-center text-white text-[13px] font-bold shrink-0`}>
                    {post.userName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-zinc-900 truncate">{post.title}</p>
                    <p className="text-[11px] text-zinc-400">{post.userName} · {post.readingTime}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-300 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </FeedSection>
      )}

      {/* ═══ B: 인기 브리핑 TOP (배경 변경 캐러셀) ═══ */}
      <section className="mb-6 sm:mb-8 relative overflow-hidden pt-6 sm:pt-8 border-t border-zinc-200/60">
        {/* 배경 이미지 — 현재 카드에 따라 변경 */}
        {rankedArticles.map((article, i) => (
          <div
            key={article.id}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: activeRankIndex === i ? 1 : 0 }}
          >
            <img src={article.thumbnail} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/70" />
          </div>
        ))}

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="px-4 sm:px-6 flex items-start justify-between mb-3 sm:mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-[20px] sm:text-[24px] font-bold tracking-tight text-white">인기 브리핑 TOP</h2>
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white/40" />
              </div>
              <p className="text-[13px] sm:text-[14px] text-white/50 mt-0.5">{period} 기준 · 구독자 수 랭킹</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 ml-4 text-amber-400">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
          </div>

          <Carousel onIndexChange={setActiveRankIndex}>
            {rankedArticles.map((article, i) => (
              <RankParticleCard key={article.id} article={article} rank={i + 1} />
            ))}
          </Carousel>

          <div className="h-6" />
        </div>
      </section>

      {/* ═══ C: 주목할 만한 크리에이터 (캐러셀) ═══ */}
      <FeedSection title="주목할 만한 크리에이터" subtitle={`${creators.length}명의 활발한 크리에이터`}
        icon={<Users className="w-5 h-5 sm:w-6 sm:h-6" />} iconColor="text-emerald-400">
        <Carousel>
          {creators.map(creator => (
            <div key={creator.name} className="w-[220px] sm:w-[260px] shrink-0" style={{ scrollSnapAlign: 'center' }}>
              <div className="bg-white rounded-2xl border border-zinc-200/80 p-4 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-11 h-11 rounded-full ${avatarColor(creator.name)} flex items-center justify-center text-white text-[17px] font-bold shrink-0`}>
                    {creator.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-bold text-zinc-900 truncate">{creator.name}</p>
                    <span className="px-1.5 py-0.5 rounded bg-zinc-100 text-[10px] font-medium text-zinc-500">{creator.personaType}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {creator.topics.slice(0, 3).map(t => (
                    <span key={t} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[10px] font-medium text-indigo-600">{t}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-[11px] text-zinc-400 mb-3">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{creator.totalSubscribers.toLocaleString()}</span>
                  <span>{creator.briefingCount}개</span>
                  <span className="text-emerald-500 font-semibold">+{creator.weeklyGrowth}/주</span>
                </div>
                <div className="space-y-1.5 mb-3 flex-1">
                  {creator.posts.slice(0, 2).map(p => (
                    <Link key={p.id} to={`/post/${p.id}`}
                      className="block text-[12px] text-zinc-600 hover:text-indigo-600 truncate transition-colors">· {p.title}</Link>
                  ))}
                </div>
                <button onClick={() => toggle(creator.name)}
                  className={`w-full py-2 rounded-xl text-[12px] font-semibold transition-all ${
                    isSubscribed(creator.name) ? 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200' : 'bg-zinc-900 text-white hover:bg-zinc-800 active:scale-[0.97]'
                  }`}>
                  {isSubscribed(creator.name)
                    ? <span className="flex items-center justify-center gap-1"><UserCheck className="w-3.5 h-3.5" /> 구독 중</span>
                    : <span className="flex items-center justify-center gap-1"><UserPlus className="w-3.5 h-3.5" /> 구독하기</span>}
                </button>
              </div>
            </div>
          ))}
        </Carousel>
      </FeedSection>

      {/* ═══ D: 급상승 브리핑 (orange 틴트 Particle 캐러셀) ═══ */}
      <FeedSection title="급상승 브리핑" subtitle="이번 주 구독자 급증 중"
        icon={<Flame className="w-5 h-5 sm:w-6 sm:h-6" />} iconColor="text-orange-400">
        <Carousel>
          {trendingArticles.map(article => (
            <TrendingParticleCard key={article.id} article={article} />
          ))}
        </Carousel>
      </FeedSection>

      {/* ═══ E: 주제별 인기 크리에이터 ═══ */}
      <FeedSection title="주제별 인기" subtitle="분야별 TOP 크리에이터 + 브리핑"
        icon={<Crown className="w-5 h-5 sm:w-6 sm:h-6" />} iconColor="text-amber-400">
        <div className="px-4 sm:px-6">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar mb-5 pb-1">
            {TOPIC_TABS.map(tab => (
              <button key={tab} onClick={() => setTopicTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-all ${
                  topicTab === tab ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200/80 text-zinc-500'
                }`}>{tab}</button>
            ))}
          </div>

          {topicCreators.length > 0 ? (
            <>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-3 mb-4 sm:grid sm:grid-cols-3 sm:overflow-visible">
                {topicCreators.slice(0, 3).map((creator, i) => (
                  <motion.div key={creator.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    className="shrink-0 w-[240px] sm:w-auto">
                    <div className="bg-white rounded-2xl border border-zinc-200/80 p-4 flex items-center gap-3">
                      <div className="relative shrink-0">
                        <div className={`w-12 h-12 rounded-full ${avatarColor(creator.name)} flex items-center justify-center text-white text-[16px] font-bold`}>
                          {creator.name.charAt(0)}
                        </div>
                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center text-[9px] font-bold text-white shadow-sm">
                          {i + 1}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] font-bold text-zinc-900 truncate">{creator.name}</p>
                        <p className="text-[11px] text-zinc-400">{creator.totalSubscribers.toLocaleString()}명 · {creator.personaType}</p>
                        <p className="text-[11px] text-emerald-500 font-semibold mt-0.5">+{creator.weeklyGrowth} 이번 주</p>
                      </div>
                      <button onClick={() => toggle(creator.name)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold shrink-0 transition-all ${
                          isSubscribed(creator.name) ? 'bg-zinc-100 text-zinc-500' : 'bg-amber-500 text-white hover:bg-amber-600'
                        }`}>{isSubscribed(creator.name) ? '구독 중' : '구독'}</button>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-2">
                {topicArticles.map((article, i) => (
                  <motion.div key={article.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                    <Link to={`/article/${article.id}`}
                      className="flex items-center gap-3 p-3 bg-white rounded-xl border border-zinc-200/80 hover:shadow-sm transition-all group">
                      <span className="w-7 h-7 rounded-full bg-zinc-100 flex items-center justify-center text-[11px] font-bold text-zinc-500 shrink-0">{i + 1}</span>
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                        <img src={article.thumbnail} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[13px] font-semibold text-zinc-900 truncate group-hover:text-indigo-600 transition-colors">{article.title}</h4>
                        <p className="text-[11px] text-zinc-400">{article.category} · {article.viewCount.toLocaleString()} views · {article.readingTime}</p>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-10">
              <p className="text-[14px] text-zinc-400">이 주제의 크리에이터가 아직 없어요</p>
            </div>
          )}
        </div>
      </FeedSection>
    </div>
  )
}
