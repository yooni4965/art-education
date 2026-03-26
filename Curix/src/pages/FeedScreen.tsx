import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Search, Clock, Plus, TrendingUp, FileText, Users, BookOpen, Flame } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useSearchHistory } from '../hooks/useSearchHistory'
import { feedPosts } from '../data/feedPosts'

export default function FeedScreen() {
  const [searchInput, setSearchInput] = useState('')
  const [showFab, setShowFab] = useState(false)
  const [activeTab, setActiveTab] = useState<'feed' | 'my' | 'trending'>('feed')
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

  const trendingTopics = [
    { label: 'AI 규제 동향', emoji: '🤖', hot: true },
    { label: '스타트업 투자', emoji: '🚀', hot: false },
    { label: '핀테크 트렌드', emoji: '💳', hot: true },
    { label: '개발자 커리어', emoji: '👨‍💻', hot: false },
    { label: '글로벌 경제', emoji: '🌍', hot: false },
    { label: '디자인 시스템', emoji: '🎨', hot: false },
    { label: '반도체 산업', emoji: '⚡', hot: true },
    { label: 'ESG 경영', emoji: '🌱', hot: false },
  ]

  return (
    <div className="relative bg-white min-h-screen">

      {/* ═══ 검색 바 ═══ */}
      <section className="pt-20 border-b border-zinc-100">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <div className="flex items-center bg-zinc-50 rounded-2xl border border-zinc-200 hover:border-zinc-300 transition-all"
            style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <Search className="ml-5 w-5 h-5 text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSearch() }}
              placeholder="어떤 주제로 브리핑을 만들까요?"
              className="flex-1 px-4 py-3.5 bg-transparent text-[15px] placeholder:text-zinc-400 outline-none"
            />
            {searchInput.trim() && (
              <button
                onClick={handleSearch}
                className="mr-2 h-9 px-4 bg-zinc-900 text-white text-[13px] font-semibold rounded-xl flex items-center gap-1.5 hover:bg-zinc-800 transition-colors shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ═══ 피드 탭 네비게이션 ═══ */}
      <div className="sticky top-16 z-30 bg-white border-b border-zinc-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex gap-1">
            {[
              { key: 'feed' as const, label: '피드', icon: BookOpen },
              { key: 'my' as const, label: `내 브리핑${history.length > 0 ? ` (${history.length})` : ''}`, icon: FileText },
              { key: 'trending' as const, label: '트렌딩', icon: TrendingUp },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-1.5 px-4 py-3 text-[14px] font-medium border-b-2 transition-all ${
                  activeTab === tab.key
                    ? 'border-zinc-900 text-zinc-900'
                    : 'border-transparent text-zinc-400 hover:text-zinc-600'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ 피드 콘텐츠 ═══ */}
      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* 피드 탭 */}
        {activeTab === 'feed' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>

            {/* 트렌딩 토픽 미니 */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-4 h-4 text-orange-500" />
                <h3 className="text-[15px] font-bold text-zinc-900">지금 뜨는 주제</h3>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {trendingTopics.slice(0, 6).map((topic, i) => (
                  <Link
                    key={i}
                    to={`/create?q=${encodeURIComponent(topic.label)}`}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-[13px] font-medium text-zinc-600 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all whitespace-nowrap shrink-0"
                  >
                    <span>{topic.emoji}</span>
                    {topic.label}
                    {topic.hot && <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />}
                  </Link>
                ))}
              </div>
            </div>

            {/* 내 브리핑 미리보기 */}
            {history.length > 0 && (
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[15px] font-bold text-zinc-900">내 최근 브리핑</h3>
                  <button onClick={() => setActiveTab('my')}
                    className="text-[13px] text-zinc-400 hover:text-zinc-600 flex items-center gap-1 transition-colors">
                    전체 보기 <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {history.slice(0, 4).map((item, i) => (
                    <motion.div key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      className="shrink-0 w-[280px]">
                      <Link to={`/briefing/${item.id}`}
                        className="block rounded-2xl border border-zinc-200 overflow-hidden bg-white hover:shadow-lg transition-all duration-300 group">
                        <div className="p-4">
                          <div className="flex flex-wrap gap-1.5 mb-2.5">
                            {item.letter.topic_tags.slice(0, 2).map(tag => (
                              <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[11px] font-medium text-indigo-600">{tag}</span>
                            ))}
                          </div>
                          <h4 className="text-[15px] font-bold text-zinc-900 mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">{item.letter.title}</h4>
                          <p className="text-[12px] text-zinc-500 leading-relaxed line-clamp-2 mb-2.5">{item.letter.subtitle}</p>
                          <div className="flex items-center text-[11px] text-zinc-400 gap-3">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.letter.reading_time_minutes}분</span>
                            <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{item.letter.sections.length}개 섹션</span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* 커뮤니티 브리핑 피드 */}
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Community</p>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-900">다른 사용자들의 브리핑</h3>
                </div>
                <Link to="/use-cases" className="hidden sm:flex items-center gap-1 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
                  전체 보기 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {feedPosts.map((post, i) => (
                  <motion.div key={post.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                    <Link to={`/post/${post.id}`}
                      className="block rounded-2xl border border-zinc-200 overflow-hidden bg-white hover:shadow-lg hover:border-indigo-200 transition-all duration-300 group">
                      <div className="p-5">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {post.topics.slice(0, 2).map(tag => (
                            <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[11px] font-medium text-indigo-600">{tag}</span>
                          ))}
                          <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-[11px] font-medium text-zinc-500">{post.personaType}</span>
                        </div>
                        <h4 className="text-[15px] font-bold text-zinc-900 mb-1.5 group-hover:text-indigo-600 transition-colors">{post.title}</h4>
                        <p className="text-[13px] text-zinc-500 leading-relaxed line-clamp-2 mb-3">{post.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                            <Users className="w-3 h-3" /> {post.subscriberCount.toLocaleString()}명 구독
                          </span>
                          <span className="text-[11px] text-zinc-400">{post.userName} 님</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 내 브리핑 탭 */}
        {activeTab === 'my' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            {history.length > 0 ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold tracking-tight text-zinc-900">내 브리핑</h2>
                  <span className="text-[13px] text-zinc-400">{history.length}개의 브리핑</span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {history.map((item, i) => (
                    <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                      <Link to={`/briefing/${item.id}`}
                        className="block rounded-2xl border border-zinc-200 overflow-hidden bg-white hover:shadow-lg transition-all duration-300 group">
                        <div className="p-5">
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {item.letter.topic_tags.slice(0, 3).map(tag => (
                              <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[11px] font-medium text-indigo-600">{tag}</span>
                            ))}
                          </div>
                          <h3 className="text-[16px] font-bold text-zinc-900 mb-1.5 group-hover:text-indigo-600 transition-colors">{item.letter.title}</h3>
                          <p className="text-[13px] text-zinc-500 leading-relaxed line-clamp-2 mb-3">{item.letter.subtitle}</p>
                          <div className="flex items-center justify-between text-[11px] text-zinc-400">
                            <div className="flex items-center gap-3">
                              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{item.letter.reading_time_minutes}분</span>
                              <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" />{item.letter.sections.length}개 섹션</span>
                            </div>
                            <span className="text-[11px] font-medium text-indigo-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                              읽기 <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-2xl bg-zinc-100 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-7 h-7 text-zinc-400" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 mb-2">아직 브리핑이 없어요</h3>
                <p className="text-[14px] text-zinc-500 mb-6">관심 주제를 검색해서 첫 번째 브리핑을 만들어보세요</p>
                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 h-11 px-6 bg-zinc-900 text-white text-[14px] font-semibold rounded-xl hover:bg-zinc-800 transition-all"
                >
                  <Plus className="w-4 h-4" /> 브리핑 만들기
                </Link>
              </div>
            )}
          </motion.div>
        )}

        {/* 트렌딩 탭 */}
        {activeTab === 'trending' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <div className="mb-8">
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 mb-2">트렌딩 토픽</h2>
              <p className="text-[14px] text-zinc-500">지금 가장 많이 찾는 주제들</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mb-10">
              {trendingTopics.map((topic, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link
                    to={`/create?q=${encodeURIComponent(topic.label)}`}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-zinc-200 bg-white hover:shadow-lg hover:border-indigo-200 transition-all text-left group"
                  >
                    <span className="text-2xl">{topic.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-[15px] font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors">{topic.label}</h4>
                        {topic.hot && (
                          <span className="px-1.5 py-0.5 rounded-md bg-orange-50 text-[10px] font-bold text-orange-600">HOT</span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-indigo-500 transition-colors" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* 인기 커뮤니티 브리핑 */}
            <div>
              <h3 className="text-lg font-bold text-zinc-900 mb-4">인기 브리핑</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {feedPosts.filter(p => p.featured).slice(0, 3).map((post, i) => (
                  <motion.div key={post.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    <Link to={`/post/${post.id}`}
                      className="block rounded-2xl border border-zinc-200 overflow-hidden bg-white hover:shadow-lg transition-all duration-300 group">
                      <div className="p-5">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {post.topics.slice(0, 2).map(tag => (
                            <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[11px] font-medium text-indigo-600">{tag}</span>
                          ))}
                        </div>
                        <h4 className="text-[15px] font-bold text-zinc-900 mb-1.5 group-hover:text-indigo-600 transition-colors">{post.title}</h4>
                        <p className="text-[13px] text-zinc-500 leading-relaxed line-clamp-2 mb-3">{post.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                            <Users className="w-3 h-3" /> {post.subscriberCount.toLocaleString()}명 구독
                          </span>
                          <span className="text-[11px] text-zinc-400">{post.userName} 님</span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* ═══ CTA ═══ */}
      <section className="py-20 bg-zinc-950 text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-4">지금 바로 브리핑을 만들어보세요</h2>
          <p className="text-base text-zinc-400 max-w-sm mx-auto mb-8">
            한 문장이면 충분합니다.<br />AI가 실시간으로 브리핑을 생성합니다.
          </p>
          <Link to="/create"
            className="inline-flex items-center gap-2 h-12 px-8 bg-white text-zinc-900 text-[15px] font-bold rounded-full hover:bg-zinc-100 transition-all">
            무료로 시작하기 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAB */}
      <AnimatePresence>
        {showFab && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-8 right-8 z-40">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-14 h-14 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 hover:scale-105 transition-all"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}>
              <Plus className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
