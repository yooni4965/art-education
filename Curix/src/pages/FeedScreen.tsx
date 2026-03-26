import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Search, Sparkles, Clock, Plus, TrendingUp, Loader2, X, FileText, ChevronDown, Users } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { EXAMPLE_PROMPTS } from '../data/suggestions'
import { generateLetter, suggestRelated, type RelatedSuggestion } from '../api/curix'
import { useSearchHistory } from '../hooks/useSearchHistory'

export default function FeedScreen() {
  const [searchInput, setSearchInput] = useState('')
  const [showFab, setShowFab] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatingStep, setGeneratingStep] = useState(0)
  const [generateError, setGenerateError] = useState<string | null>(null)

  const pipelineSteps = [
    { label: '검색 쿼리 생성', desc: '주제를 분석하고 검색 전략을 수립합니다' },
    { label: '멀티소스 수집', desc: 'Tavily 웹 검색 + RSS 피드에서 콘텐츠를 수집합니다' },
    { label: '데이터 정제', desc: '중복 제거, 날짜 정렬, 품질 필터링을 수행합니다' },
    { label: 'AI 레터 생성', desc: 'Gemini가 수집된 콘텐츠를 편집하고 브리핑을 작성합니다' },
    { label: '결과 렌더링', desc: '마크다운 변환 및 출처 링크를 삽입합니다' },
  ]
  const [relatedTopics, setRelatedTopics] = useState<RelatedSuggestion[]>([])
  const [showOptions, setShowOptions] = useState(false)
  const [persona, setPersona] = useState<'insight' | 'summary' | 'curation'>('insight')
  const [tone, setTone] = useState<string>('전문적이고 깊이 있는')
  const [readingTime, setReadingTime] = useState<string>('5분 이내')
  const navigate = useNavigate()
  const { history, addToHistory } = useSearchHistory()

  const personaOptions = [
    { value: 'summary' as const, label: '요약형', desc: '핵심만 간결하게' },
    { value: 'insight' as const, label: '인사이트형', desc: '맥락 분석 + 전망' },
    { value: 'curation' as const, label: '큐레이션형', desc: '추천 아이템 모음' },
  ]
  const toneOptions = [
    { value: '친근하고 편안한', label: '친근한' },
    { value: '전문적이고 깊이 있는', label: '전문적' },
    { value: '간결하고 실용적인', label: '간결한' },
  ]
  const readingTimeOptions = [
    { value: '3분 이내', label: '3분' },
    { value: '5분 이내', label: '5분' },
    { value: '10분 이상', label: '10분+' },
  ]

  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleQuickGenerate = async () => {
    if (!searchInput.trim()) return
    setIsGenerating(true)
    setGenerateError(null)
    setGeneratingStep(0)

    // 파이프라인 단계별 타이머
    const timers = [
      setTimeout(() => setGeneratingStep(1), 3000),
      setTimeout(() => setGeneratingStep(2), 10000),
      setTimeout(() => setGeneratingStep(3), 15000),
      setTimeout(() => setGeneratingStep(4), 50000),
    ]

    try {
      const result = await generateLetter({
        topic: searchInput.trim(),
        persona,
        tone,
        readingTime,
        keywords: searchInput.trim().split(/\s+/),
      })

      const item = addToHistory({
        query: searchInput.trim(),
        topics: result.letter.topic_tags,
        tone,
        readingTime,
        letter: result.letter,
      })

      // 관련 토픽 추천 (백그라운드)
      suggestRelated(searchInput.trim(), result.letter.topic_tags).then(setRelatedTopics)

      setSearchInput('')
      navigate(`/briefing/${item.id}`)
    } catch (err) {
      setGenerateError(err instanceof Error ? err.message : '생성에 실패했습니다.')
    } finally {
      timers.forEach(clearTimeout)
      setIsGenerating(false)
      setGeneratingStep(0)
    }
  }

  const trendingTopics = ['AI 규제 동향', '스타트업 투자', '핀테크 트렌드', '개발자 커리어', '글로벌 경제', '디자인 시스템']

  return (
    <div className="relative bg-white min-h-screen">
      {/* ═══ HERO + SEARCH ═══ */}
      <section className="relative pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-[#fafafa]">
        <div className="absolute top-20 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(129,140,248,0.12) 0%, transparent 70%)' }} />

        <div className="relative max-w-[700px] mx-auto px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] text-zinc-900 mb-4" style={{ letterSpacing: '-0.03em' }}>
            무엇이 궁금하세요?
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base text-zinc-500 mb-8">
            주제를 입력하면 AI가 실시간으로 브리핑을 생성합니다.
          </motion.p>

          {/* Search Bar */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xl mx-auto mb-5">
            <div className="flex items-center bg-white rounded-2xl border border-zinc-200"
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <Search className="ml-5 w-5 h-5 text-zinc-400 shrink-0" />
              <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleQuickGenerate() }}
                placeholder="예: AI 규제 동향을 분석해줘"
                disabled={isGenerating}
                className="flex-1 px-4 py-4 bg-transparent text-base placeholder:text-zinc-400 outline-none disabled:opacity-50" />
              <button onClick={handleQuickGenerate} disabled={!searchInput.trim() || isGenerating}
                className="mr-2 h-10 px-5 bg-zinc-900 text-white text-sm font-semibold rounded-xl flex items-center gap-1.5 hover:bg-zinc-800 transition-colors shrink-0 disabled:opacity-40 disabled:cursor-not-allowed">
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Sparkles className="w-4 h-4" /> 생성</>}
              </button>
            </div>
          </motion.div>

          {/* Options Toggle */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-xl mx-auto mb-4">
            <button onClick={() => setShowOptions(!showOptions)}
              className="inline-flex items-center gap-1.5 text-[13px] text-zinc-400 hover:text-zinc-600 transition-colors">
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showOptions ? 'rotate-180' : ''}`} />
              스타일 설정
              <span className="text-zinc-300">|</span>
              <span className="text-zinc-500">{personaOptions.find(p => p.value === persona)?.label} · {toneOptions.find(t => t.value === tone)?.label} · {readingTimeOptions.find(r => r.value === readingTime)?.label}</span>
            </button>

            <AnimatePresence>
              {showOptions && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden">
                  <div className="mt-3 p-4 bg-white rounded-2xl border border-zinc-200 text-left space-y-4"
                    style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                    {/* 페르소나 */}
                    <div>
                      <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">스타일</p>
                      <div className="flex gap-2">
                        {personaOptions.map(p => (
                          <button key={p.value} onClick={() => setPersona(p.value)}
                            className={`flex-1 px-3 py-2.5 rounded-xl text-[13px] font-medium border transition-all ${
                              persona === p.value
                                ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                : 'border-zinc-200 text-zinc-500 hover:border-zinc-300'
                            }`}>
                            <div>{p.label}</div>
                            <div className="text-[11px] font-normal mt-0.5 opacity-70">{p.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* 톤 + 분량 */}
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">톤</p>
                        <div className="flex gap-1.5">
                          {toneOptions.map(t => (
                            <button key={t.value} onClick={() => setTone(t.value)}
                              className={`flex-1 px-2.5 py-2 rounded-lg text-[12px] font-medium border transition-all ${
                                tone === t.value
                                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                  : 'border-zinc-200 text-zinc-500 hover:border-zinc-300'
                              }`}>
                              {t.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-2">분량</p>
                        <div className="flex gap-1.5">
                          {readingTimeOptions.map(r => (
                            <button key={r.value} onClick={() => setReadingTime(r.value)}
                              className={`flex-1 px-2.5 py-2 rounded-lg text-[12px] font-medium border transition-all ${
                                readingTime === r.value
                                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                                  : 'border-zinc-200 text-zinc-500 hover:border-zinc-300'
                              }`}>
                              {r.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Pipeline Progress / Error */}
          <AnimatePresence>
            {isGenerating && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="max-w-md mx-auto mb-6">
                <div className="bg-white rounded-2xl border border-zinc-200 p-5 text-left"
                  style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                  <div className="flex items-center gap-2 mb-4">
                    <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                    <span className="text-[13px] font-semibold text-zinc-900">브리핑 생성 중...</span>
                  </div>
                  <div className="space-y-2.5">
                    {pipelineSteps.map((s, i) => {
                      const isDone = i < generatingStep
                      const isActive = i === generatingStep
                      return (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                            isDone ? 'bg-indigo-600' : isActive ? 'bg-indigo-100 border-2 border-indigo-400' : 'bg-zinc-100'
                          }`}>
                            {isDone ? (
                              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            ) : isActive ? (
                              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                            ) : (
                              <div className="w-2 h-2 rounded-full bg-zinc-300" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-[13px] font-medium transition-colors ${isDone ? 'text-indigo-600' : isActive ? 'text-zinc-900' : 'text-zinc-400'}`}>
                              {s.label}
                            </p>
                            {isActive && (
                              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="text-[11px] text-zinc-500 mt-0.5">{s.desc}</motion.p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}
            {generateError && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="mb-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-[13px] text-red-600 font-medium">
                  {generateError}
                  <button onClick={() => setGenerateError(null)}><X className="w-3.5 h-3.5" /></button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Tags */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
            {EXAMPLE_PROMPTS.map((p, i) => (
              <button key={i} onClick={() => setSearchInput(p)} disabled={isGenerating}
                className="px-3.5 py-1.5 rounded-full text-[13px] text-zinc-500 bg-white border border-zinc-200/80 hover:border-zinc-300 hover:text-zinc-700 transition-all disabled:opacity-40">
                {p}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ MY BRIEFINGS (검색 이력 기반 피드) ═══ */}
      {history.length > 0 && (
        <section className="py-16 border-t border-zinc-100">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">My Briefings</p>
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900">내 브리핑</h2>
              </div>
              <span className="text-[13px] text-zinc-400">{history.length}개의 브리핑</span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {history.slice(0, 6).map((item, i) => (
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
          </div>
        </section>
      )}

      {/* ═══ TRENDING TOPICS ═══ */}
      <section className={`py-16 bg-[#fafafa] border-t border-zinc-100 ${history.length === 0 ? '' : ''}`}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            <h2 className="text-xl font-bold tracking-tight text-zinc-900">트렌딩 토픽</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {trendingTopics.map((topic, i) => (
              <button key={i} onClick={() => { setSearchInput(topic); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                className="px-4 py-2.5 rounded-xl bg-white border border-zinc-200 text-[14px] font-medium text-zinc-600 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all">
                {topic}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ COMMUNITY BRIEFINGS (다른 사용자가 만든 것처럼 보이는 추천) ═══ */}
      {relatedTopics.length > 0 && (() => {
        const fakeUsers = ['민지', '서윤', '준호', '하은', '도현', '예린', '시우', '소율']
        const fakeCounts = [342, 128, 567, 89, 231, 445, 176, 312]
        const fakePersonas = ['인사이트형', '요약형', '큐레이션형', '인사이트형']
        return (
          <section className="py-16 border-t border-zinc-100">
            <div className="max-w-5xl mx-auto px-6">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Community</p>
                  <h2 className="text-2xl font-bold tracking-tight text-zinc-900">다른 사용자들의 브리핑</h2>
                </div>
                <Link to="/use-cases" className="hidden sm:flex items-center gap-1 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
                  전체 보기 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedTopics.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                    <button
                      onClick={() => { setSearchInput(item.topic); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                      className="block w-full text-left rounded-2xl border border-zinc-200 overflow-hidden bg-white hover:shadow-lg hover:border-indigo-200 transition-all duration-300 group">
                      <div className="p-5">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {item.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[11px] font-medium text-indigo-600">{tag}</span>
                          ))}
                          <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-[11px] font-medium text-zinc-500">{fakePersonas[i % fakePersonas.length]}</span>
                        </div>
                        <h3 className="text-[15px] font-bold text-zinc-900 mb-1.5 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                        <p className="text-[13px] text-zinc-500 leading-relaxed line-clamp-2 mb-3">{item.subtitle}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                            <Users className="w-3 h-3" /> {fakeCounts[i % fakeCounts.length].toLocaleString()}명 구독
                          </span>
                          <span className="text-[11px] text-zinc-400">{fakeUsers[i % fakeUsers.length]} 님</span>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )
      })()}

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
