import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, Search, Clock, Plus, FileText, Users,
  ExternalLink, Sparkles, ThumbsUp, ThumbsDown,
  TrendingUp, ChevronDown, ChevronUp, Flame, X,
  Newspaper, Eye, Bookmark, Zap
} from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useSearchHistory } from '../hooks/useSearchHistory'
import { feedPosts } from '../data/feedPosts'
import { getRecommendedContent, type RecommendedArticle } from '../data/recommendedContent'
import ReactMarkdown from 'react-markdown'

// ─── 통합 피드 아이템 타입 ───
type FeedItem =
  | { type: 'hero'; data: typeof feedPosts[0] }
  | { type: 'my-brief'; data: ReturnType<typeof useSearchHistory>['history'][0]; reason: string }
  | { type: 'recommended'; data: RecommendedArticle; reason: string }
  | { type: 'community'; data: typeof feedPosts[0]; reason: string; label?: string }
  | { type: 'create-cta' }
  | { type: 'trending-block' }

// ─── 카드가 "tall" (썸네일 있음)인지 판별 ───
function isTallItem(item: FeedItem): boolean {
  if (item.type === 'recommended' && item.data.thumbnail) return true
  if (item.type === 'community') return true
  return false
}

export default function FeedScreen() {
  const [searchInput, setSearchInput] = useState('')
  const [showFab, setShowFab] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const [disliked, setDisliked] = useState<Set<string>>(new Set())
  const navigate = useNavigate()
  const { history } = useSearchHistory()

  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSearch = () => {
    if (!searchInput.trim()) return
    navigate(`/create?q=${encodeURIComponent(searchInput.trim())}`)
  }

  const userTags = history.flatMap(item => item.letter?.topic_tags || item.topics || [])
  const uniqueTags = [...new Set(userTags)]
  const recommendedArticles = getRecommendedContent(uniqueTags, 6)

  const trendingTopics = [
    { label: 'AI 규제 동향', emoji: '🤖', hot: true },
    { label: '스타트업 투자', emoji: '🚀', hot: false },
    { label: '핀테크 트렌드', emoji: '💳', hot: true },
    { label: '개발자 커리어', emoji: '👨‍💻', hot: false },
    { label: '글로벌 경제', emoji: '🌍', hot: false },
    { label: '반도체 산업', emoji: '⚡', hot: true },
  ]

  // ─── 통합 피드 빌드 ───
  const feedItems = useMemo<FeedItem[]>(() => {
    const items: FeedItem[] = []
    const heroPost = feedPosts.find(p => p.featured) || feedPosts[0]
    items.push({ type: 'hero', data: heroPost })

    // 내 브리핑 (최근 2개)
    history.slice(0, 2).forEach(item => {
      items.push({ type: 'my-brief', data: item, reason: '내가 만든 브리프' })
    })

    // 추천 콘텐츠 2개
    recommendedArticles.slice(0, 2).forEach(article => {
      const matchedTag = uniqueTags.find(t => article.tags.includes(t))
      items.push({
        type: 'recommended',
        data: article,
        reason: matchedTag ? `${matchedTag}에 관심이 있어 추천됨` : '오늘의 추천 콘텐츠',
      })
    })

    // 브리프 생성 CTA 삽입
    items.push({ type: 'create-cta' })

    // 커뮤니티 인기 브리핑 2개
    const popularPosts = feedPosts.filter(p => p.id !== heroPost.id).slice(0, 2)
    popularPosts.forEach(post => {
      items.push({
        type: 'community',
        data: post,
        reason: `${post.subscriberCount.toLocaleString()}명이 구독 중`,
        label: post.featured ? '지금 인기' : '트렌딩 브리프',
      })
    })

    // 추천 콘텐츠 2개 더
    recommendedArticles.slice(2, 4).forEach(article => {
      const matchedTag = uniqueTags.find(t => article.tags.includes(t))
      items.push({
        type: 'recommended',
        data: article,
        reason: matchedTag ? `최근 활동 기반 추천` : '에디터 추천',
      })
    })

    // 트렌딩 블록
    items.push({ type: 'trending-block' })

    // 나머지 커뮤니티
    feedPosts.filter(p => p.id !== heroPost.id && !popularPosts.includes(p)).slice(0, 3).forEach(post => {
      items.push({
        type: 'community',
        data: post,
        reason: '사람들이 많이 저장',
        label: '커뮤니티',
      })
    })

    // 나머지 추천
    recommendedArticles.slice(4).forEach(article => {
      items.push({
        type: 'recommended',
        data: article,
        reason: '요즘 많이 보는 주제',
      })
    })

    // 내 브리핑 나머지
    history.slice(2, 4).forEach(item => {
      items.push({ type: 'my-brief', data: item, reason: '내 브리프 히스토리' })
    })

    return items
  }, [history, recommendedArticles, uniqueTags])

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id)
  }

  const handleLike = (id: string) => {
    setLiked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
    setDisliked(prev => { const next = new Set(prev); next.delete(id); return next })
  }

  const handleDislike = (id: string) => {
    setDisliked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })
    setLiked(prev => { const next = new Set(prev); next.delete(id); return next })
  }

  // ─── 히어로와 나머지 아이템 분리 ───
  const heroItem = feedItems.find(item => item.type === 'hero')
  const gridItems = feedItems.filter(item => item.type !== 'hero')

  // ─── 2-column masonry 분배: left/right 교대 배치 ───
  const { leftCol, rightCol } = useMemo(() => {
    const left: { item: FeedItem; index: number }[] = []
    const right: { item: FeedItem; index: number }[] = []
    gridItems.forEach((item, index) => {
      // full-width 아이템은 건너뜀 (별도 렌더링)
      if (item.type === 'create-cta' || item.type === 'trending-block') return
      if (index % 2 === 0) {
        left.push({ item, index })
      } else {
        right.push({ item, index })
      }
    })
    return { leftCol: left, rightCol: right }
  }, [gridItems])

  // full-width 아이템 (CTA, trending) 위치 결정
  const fullWidthItems = gridItems
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.type === 'create-cta' || item.type === 'trending-block')

  // ─── 카드 렌더 함수 ───
  function renderCard(item: FeedItem, index: number) {
    switch (item.type) {

      // ━━━ 내 브리프 카드 (compact) ━━━
      case 'my-brief': {
        const brief = item.data
        const cardId = `my-${brief.id}`
        return (
          <motion.div key={cardId} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }}>
            <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:shadow-lg transition-all duration-300">
              {/* 추천 이유 */}
              <div className="px-4 pt-3.5 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center">
                  <FileText className="w-3 h-3 text-indigo-600" />
                </div>
                <span className="text-[11px] font-medium text-indigo-600">{item.reason}</span>
              </div>
              {/* 카드 본문 */}
              <div className="p-4 pt-2.5 cursor-pointer" onClick={() => toggleExpand(cardId)}>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {brief.letter.topic_tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-zinc-100 text-[10px] font-medium text-zinc-600">{tag}</span>
                  ))}
                </div>
                <h3 className="text-[15px] font-bold text-zinc-900 mb-1 leading-snug">{brief.letter.title}</h3>
                <p className="text-[12px] text-zinc-500 leading-relaxed line-clamp-2 mb-2.5">{brief.letter.subtitle}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-zinc-400 flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />{brief.letter.reading_time_minutes}분
                  </span>
                  <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                    {expandedId === cardId ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </div>

              {/* 확장 */}
              <AnimatePresence>
                {expandedId === cardId && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div className="px-4 pb-4 border-t border-zinc-100 pt-3 max-h-[50vh] overflow-y-auto">
                      <p className="text-[12px] text-zinc-600 leading-relaxed mb-3">{brief.letter.intro}</p>
                      {brief.letter.sections.slice(0, 2).map((sec, si) => (
                        <div key={si} className="mb-3">
                          {sec.title && <h4 className="text-[13px] font-bold text-zinc-800 mb-1">{sec.title}</h4>}
                          <div className="text-[12px] text-zinc-600 leading-relaxed prose prose-sm max-w-none">
                            <ReactMarkdown>{sec.content}</ReactMarkdown>
                          </div>
                        </div>
                      ))}
                      <Link to={`/briefing/${brief.id}`}
                        className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                        전체 브리프 보기 <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 피드백 버튼 */}
              <FeedbackBar id={cardId} liked={liked} disliked={disliked} onLike={handleLike} onDislike={handleDislike} />
            </div>
          </motion.div>
        )
      }

      // ━━━ 추천 콘텐츠 카드 ━━━
      case 'recommended': {
        const article = item.data
        const cardId = `rec-${article.id}`
        const hasThumbnail = !!article.thumbnail
        return (
          <motion.div key={cardId} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }}>
            <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:shadow-lg transition-all duration-300">
              {/* 썸네일 (tall card) */}
              {hasThumbnail && (
                <div className="w-full h-36 overflow-hidden">
                  <img src={article.thumbnail} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              {/* 추천 이유 */}
              <div className="px-4 pt-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-violet-600" />
                  </div>
                  <span className="text-[11px] font-medium text-violet-600">{item.reason}</span>
                </div>
                <span className="text-[11px] text-zinc-300">{article.publishedAt}</span>
              </div>
              {/* 본문 */}
              <div className="p-4 pt-2.5 cursor-pointer" onClick={() => toggleExpand(cardId)}>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-medium text-zinc-400 flex items-center gap-1">
                    <Newspaper className="w-3 h-3" />{article.source}
                  </span>
                </div>
                <h3 className="text-[15px] font-bold text-zinc-900 mb-1 leading-snug line-clamp-2">{article.title}</h3>
                <p className="text-[12px] text-zinc-500 leading-relaxed line-clamp-2">{article.summary}</p>
                <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-zinc-50">
                  <div className="flex flex-wrap gap-1.5">
                    {article.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-zinc-100 text-[10px] font-medium text-zinc-500">{tag}</span>
                    ))}
                    <span className="text-[11px] text-zinc-400 flex items-center gap-1 ml-1">
                      <Clock className="w-3 h-3" />{article.readingTime}
                    </span>
                  </div>
                  <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                    {expandedId === cardId ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </div>

              {/* 확장 */}
              <AnimatePresence>
                {expandedId === cardId && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div className="px-4 pb-4 border-t border-zinc-100 pt-3">
                      <p className="text-[12px] text-zinc-600 leading-relaxed mb-3">{article.summary}</p>
                      <div className="flex items-center gap-2.5">
                        <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 h-7 px-3 rounded-lg bg-zinc-100 text-[11px] font-medium text-zinc-700 hover:bg-zinc-200 transition-colors">
                          <ExternalLink className="w-3 h-3" /> 원문 보기
                        </a>
                        <Link to={`/create?q=${encodeURIComponent(article.title)}`}
                          className="inline-flex items-center gap-1.5 h-7 px-3 rounded-lg bg-indigo-600 text-[11px] font-medium text-white hover:bg-indigo-700 transition-colors">
                          <Zap className="w-3 h-3" /> 브리프 만들기
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <FeedbackBar id={cardId} liked={liked} disliked={disliked} onLike={handleLike} onDislike={handleDislike} />
            </div>
          </motion.div>
        )
      }

      // ━━━ 커뮤니티 카드 (tall - has image area) ━━━
      case 'community': {
        const post = item.data
        const cardId = `comm-${post.id}`
        return (
          <motion.div key={cardId} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }}>
            <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:shadow-lg transition-all duration-300">
              {/* 컬러 배너 (tall 효과) */}
              <div className="h-3 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-emerald-500/10" />
              {/* 라벨 + 추천 이유 */}
              <div className="px-4 pt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.label === '지금 인기' ? (
                    <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center">
                      <Flame className="w-3 h-3 text-orange-500" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                      <Users className="w-3 h-3 text-emerald-600" />
                    </div>
                  )}
                  <span className={`text-[11px] font-medium ${item.label === '지금 인기' ? 'text-orange-600' : 'text-emerald-600'}`}>
                    {item.label}
                  </span>
                </div>
                <span className="text-[11px] text-zinc-300">{item.reason}</span>
              </div>
              {/* 본문 */}
              <div className="p-4 pt-2.5 cursor-pointer" onClick={() => toggleExpand(cardId)}>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {post.topics.slice(0, 2).map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-zinc-100 text-[10px] font-medium text-zinc-600">{tag}</span>
                  ))}
                  <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-[10px] font-medium text-indigo-500">{post.personaType}</span>
                </div>
                <h3 className="text-[15px] font-bold text-zinc-900 mb-1 leading-snug">{post.title}</h3>
                <p className="text-[12px] text-zinc-500 leading-relaxed line-clamp-3 mb-2.5">{post.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readingTime}</span>
                    <span>{post.userName} 님</span>
                  </div>
                  <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                    {expandedId === cardId ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </span>
                </div>
              </div>

              {/* 확장 */}
              <AnimatePresence>
                {expandedId === cardId && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <div className="px-4 pb-4 border-t border-zinc-100 pt-3 max-h-[50vh] overflow-y-auto">
                      <p className="text-[12px] text-zinc-600 leading-relaxed mb-3">{post.newsletterContent.intro}</p>
                      {post.newsletterContent.sections.slice(0, 2).map((sec, si) => (
                        <div key={si} className="mb-3">
                          {sec.title && <h4 className="text-[13px] font-bold text-zinc-800 mb-1">{sec.title}</h4>}
                          <div className="text-[12px] text-zinc-600 leading-relaxed prose prose-sm max-w-none">
                            <ReactMarkdown>{sec.content}</ReactMarkdown>
                          </div>
                        </div>
                      ))}
                      <Link to={`/post/${post.id}`}
                        className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                        전체 보기 <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <FeedbackBar id={cardId} liked={liked} disliked={disliked} onLike={handleLike} onDislike={handleDislike} />
            </div>
          </motion.div>
        )
      }

      default:
        return null
    }
  }

  // ─── 전체 아이템을 순서대로 렌더링하되, masonry 배치 ───
  // hero -> full-width, 나머지는 2-col masonry, CTA/trending은 full-width 삽입
  // 순서를 유지하면서 interleave하기 위해, 아이템을 "행" 단위로 구성
  const rows = useMemo(() => {
    const result: { type: 'full'; item: FeedItem; index: number }[] | { type: 'pair'; left: FeedItem; right: FeedItem | null; leftIdx: number; rightIdx: number }[] = []
    const r: Array<
      | { kind: 'full'; item: FeedItem; index: number }
      | { kind: 'pair'; left: FeedItem; right: FeedItem | null; leftIdx: number; rightIdx: number }
    > = []

    // Skip hero (rendered separately)
    const nonHero = feedItems.filter(item => item.type !== 'hero')
    let pairBuffer: { item: FeedItem; index: number }[] = []
    let globalIdx = 1 // start after hero

    for (const item of nonHero) {
      if (item.type === 'create-cta' || item.type === 'trending-block') {
        // Flush pair buffer first
        if (pairBuffer.length > 0) {
          r.push({
            kind: 'pair',
            left: pairBuffer[0].item,
            right: pairBuffer[1]?.item || null,
            leftIdx: pairBuffer[0].index,
            rightIdx: pairBuffer[1]?.index ?? 0,
          })
          pairBuffer = []
        }
        r.push({ kind: 'full', item, index: globalIdx })
      } else {
        pairBuffer.push({ item, index: globalIdx })
        if (pairBuffer.length === 2) {
          r.push({
            kind: 'pair',
            left: pairBuffer[0].item,
            right: pairBuffer[1].item,
            leftIdx: pairBuffer[0].index,
            rightIdx: pairBuffer[1].index,
          })
          pairBuffer = []
        }
      }
      globalIdx++
    }

    // Flush remaining
    if (pairBuffer.length > 0) {
      r.push({
        kind: 'pair',
        left: pairBuffer[0].item,
        right: pairBuffer[1]?.item || null,
        leftIdx: pairBuffer[0].index,
        rightIdx: pairBuffer[1]?.index ?? 0,
      })
    }

    return r
  }, [feedItems])

  return (
    <div className="relative bg-zinc-50 min-h-screen">

      {/* ═══ 검색 바 (고정) ═══ */}
      <div className="sticky top-16 z-30 bg-white/80 backdrop-blur-xl border-b border-zinc-100">
        <div className="max-w-3xl mx-auto px-5 py-3">
          <div className="flex items-center bg-zinc-100 rounded-2xl transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-200 border border-transparent">
            <Search className="ml-4 w-4 h-4 text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSearch() }}
              placeholder="어떤 주제로 브리프를 만들까요?"
              className="flex-1 px-3 py-3 bg-transparent text-[14px] placeholder:text-zinc-400 outline-none"
            />
            {searchInput.trim() && (
              <button onClick={handleSearch}
                className="mr-2 h-8 px-3.5 bg-zinc-900 text-white text-[12px] font-semibold rounded-xl flex items-center gap-1 hover:bg-zinc-800 transition-colors shrink-0">
                만들기 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ═══ 피드 스트림 ═══ */}
      <div className="max-w-3xl mx-auto px-5 pt-6 pb-20">

        {/* 개인화 라벨 */}
        {uniqueTags.length > 0 && (
          <div className="flex items-center gap-2 mb-6 px-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span className="text-[12px] text-zinc-500">
              <span className="font-medium text-zinc-700">{uniqueTags.slice(0, 3).join(', ')}</span> 관심사 기반으로 피드가 구성됩니다
            </span>
          </div>
        )}

        {/* ━━━ 히어로 카드 (full width) ━━━ */}
        {heroItem && heroItem.type === 'hero' && (
          <motion.div key="hero" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-5">
            <div
              className="relative rounded-3xl overflow-hidden bg-zinc-900 text-white cursor-pointer group"
              onClick={() => toggleExpand('hero')}
            >
              <div className="absolute inset-0">
                <img src={heroItem.data.image} alt="" className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent" />
              </div>
              <div className="relative p-8 md:p-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-wider">오늘의 브리프</span>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-500/30 backdrop-blur-sm text-[11px] font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />{heroItem.data.readingTime}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 leading-tight">{heroItem.data.title}</h1>
                <p className="text-[15px] text-zinc-300 leading-relaxed mb-5 max-w-lg">{heroItem.data.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {heroItem.data.topics.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-medium">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-zinc-400">{heroItem.data.userName} 님 · {heroItem.data.subscriberCount.toLocaleString()}명 구독</span>
                  <span className="text-[13px] font-medium flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                    읽어보기 <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* 확장 콘텐츠 */}
              <AnimatePresence>
                {expandedId === 'hero' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="relative border-t border-white/10"
                  >
                    <div className="p-8 md:p-10 max-h-[60vh] overflow-y-auto">
                      <p className="text-[14px] text-zinc-300 leading-relaxed mb-4">{heroItem.data.newsletterContent.intro}</p>
                      {heroItem.data.newsletterContent.sections.map((sec, si) => (
                        <div key={si} className="mb-4">
                          {sec.title && <h4 className="text-[15px] font-bold mb-2">{sec.title}</h4>}
                          <div className="text-[14px] text-zinc-300 leading-relaxed prose prose-invert prose-sm max-w-none">
                            <ReactMarkdown>{sec.content}</ReactMarkdown>
                          </div>
                        </div>
                      ))}
                      <div className="mt-6 pt-4 border-t border-white/10">
                        <Link to={`/post/${heroItem.data.id}`} className="text-[13px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors">
                          전체 보기 <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* ━━━ Masonry 2-column grid ━━━ */}
        <div className="space-y-4">
          {rows.map((row, rowIdx) => {
            if (row.kind === 'full') {
              // Full-width items: CTA and Trending
              if (row.item.type === 'create-cta') {
                return (
                  <motion.div key="create-cta" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-6 text-white">
                      <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-4 h-4" />
                        <span className="text-[13px] font-semibold">원하는 주제로 브리프 만들기</span>
                      </div>
                      <p className="text-[13px] text-indigo-200 mb-4">키워드 하나면 AI가 2분 안에 맞춤 브리프를 생성합니다</p>
                      <div className="flex items-center bg-white/15 backdrop-blur-sm rounded-xl border border-white/20">
                        <input
                          type="text"
                          value={searchInput}
                          onChange={e => setSearchInput(e.target.value)}
                          onKeyDown={e => { if (e.key === 'Enter') handleSearch() }}
                          placeholder="예: AI 반도체 트렌드"
                          className="flex-1 px-4 py-3 bg-transparent text-[14px] text-white placeholder:text-indigo-300 outline-none"
                        />
                        <button onClick={handleSearch}
                          className="mr-2 h-8 px-4 bg-white text-indigo-700 text-[12px] font-bold rounded-lg hover:bg-indigo-50 transition-colors shrink-0">
                          만들기
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              }
              if (row.item.type === 'trending-block') {
                return (
                  <motion.div key="trending" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="w-4 h-4 text-zinc-900" />
                        <h3 className="text-[14px] font-bold text-zinc-900">요즘 많이 찾는 주제</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {trendingTopics.map((topic, i) => (
                          <Link key={i} to={`/create?q=${encodeURIComponent(topic.label)}`}
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-50 border border-zinc-100 text-[13px] font-medium text-zinc-600 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all">
                            <span className="text-sm">{topic.emoji}</span>
                            {topic.label}
                            {topic.hot && <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )
              }
              return null
            }

            // ━━━ 2-column pair row ━━━
            return (
              <div key={`row-${rowIdx}`} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <div>{renderCard(row.left, row.leftIdx)}</div>
                {row.right && <div>{renderCard(row.right, row.rightIdx)}</div>}
              </div>
            )
          })}
        </div>
      </div>

      {/* ═══ FAB ═══ */}
      <AnimatePresence>
        {showFab && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-8 right-8 z-40">
            <Link to="/create"
              className="w-14 h-14 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 hover:scale-105 transition-all"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
              <Plus className="w-6 h-6" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── 피드백 바 컴포넌트 ───
function FeedbackBar({ id, liked, disliked, onLike, onDislike }: {
  id: string
  liked: Set<string>
  disliked: Set<string>
  onLike: (id: string) => void
  onDislike: (id: string) => void
}) {
  return (
    <div className="px-4 py-2 border-t border-zinc-50 flex items-center gap-1">
      <button onClick={() => onLike(id)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
          liked.has(id) ? 'bg-indigo-50 text-indigo-600' : 'text-zinc-400 hover:bg-zinc-50 hover:text-zinc-600'
        }`}>
        <ThumbsUp className="w-3.5 h-3.5" /> 관심 있음
      </button>
      <button onClick={() => onDislike(id)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
          disliked.has(id) ? 'bg-red-50 text-red-500' : 'text-zinc-400 hover:bg-zinc-50 hover:text-zinc-600'
        }`}>
        <ThumbsDown className="w-3.5 h-3.5" /> 관심 없음
      </button>
    </div>
  )
}
