import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Clock, Sparkles, TrendingUp, BookOpen, Eye, FileText, Loader2, Users } from 'lucide-react'
import { useSearchHistory } from '../hooks/useSearchHistory'
import { suggestRelated, type RelatedSuggestion } from '../api/curix'

const POPULAR_REQUESTS = [
  { label: '매주 AI 규제 동향 심층 분석', emoji: '🤖' },
  { label: '스타트업 펀딩·투자 위클리', emoji: '🚀' },
  { label: '글로벌 경제 핵심 브리핑', emoji: '🌍' },
  { label: '개발자 커리어 성장 인사이트', emoji: '💻' },
  { label: '디지털 마케팅 전략 케이스', emoji: '📈' },
  { label: '핀테크·크립토 시장 요약', emoji: '💰' },
]

export default function ExplorePage() {
  const navigate = useNavigate()
  const { history } = useSearchHistory()
  const [relatedTopics, setRelatedTopics] = useState<RelatedSuggestion[]>([])
  const [loadingRelated, setLoadingRelated] = useState(false)

  const fallbackTopics: RelatedSuggestion[] = [
    { topic: 'AI 규제와 글로벌 정책 동향', title: 'AI 규제 최신 동향', subtitle: '글로벌 AI 규제 프레임워크와 각국 정책 비교 분석', tags: ['AI', '정책'] },
    { topic: '스타트업 투자 트렌드 2026', title: '스타트업 투자 리포트', subtitle: '2026년 주목할 투자 트렌드와 유망 섹터 분석', tags: ['스타트업', '투자'] },
    { topic: '프로덕트 디자인 트렌드', title: '디자인 트렌드 큐레이션', subtitle: '최신 UI/UX 트렌드와 디자인 시스템 동향', tags: ['디자인', 'UX'] },
    { topic: '개발자 커리어 성장 전략', title: '개발자 커리어 인사이트', subtitle: '시니어 개발자로 성장하기 위한 핵심 전략', tags: ['커리어', '테크'] },
  ]

  // 관련 브리핑 추천 (API 실패 시 폴백 데이터 사용)
  useEffect(() => {
    setLoadingRelated(true)
    const query = history.length > 0 ? history[0].query : 'AI 트렌드와 테크 산업'
    const tags = history.length > 0
      ? [...new Set(history.flatMap(h => h.letter.topic_tags))].slice(0, 5)
      : ['AI', '테크', '스타트업', '디자인']

    suggestRelated(query, tags)
      .then(results => setRelatedTopics(results.length > 0 ? results : fallbackTopics))
      .finally(() => setLoadingRelated(false))
  }, [history.length])

  // 이력에서 고유 카테고리 추출
  const allTags = [...new Set(history.flatMap(h => h.letter.topic_tags))]
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const filteredHistory = selectedTag
    ? history.filter(h => h.letter.topic_tags.includes(selectedTag))
    : history

  return (
    <div className="min-h-screen pt-16 bg-[#fafafa]">
      {/* Hero */}
      <div className="bg-white border-b border-zinc-100">
        <div className="max-w-5xl mx-auto px-6 pt-14 pb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
              <Eye className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Explore</p>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-3">활용 사례</h1>
          <p className="text-base text-zinc-500 max-w-lg leading-relaxed">
            내가 만든 브리핑과 관련된 주제를 탐색하고, 새로운 브리핑을 생성해보세요.
          </p>
        </div>
      </div>

      {/* Tag Filter (이력이 있을 때만) */}
      {allTags.length > 0 && (
        <div className="sticky top-16 z-20 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
          <div className="max-w-5xl mx-auto px-6 py-3 flex gap-1.5 overflow-x-auto no-scrollbar">
            <button onClick={() => setSelectedTag(null)}
              className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all ${
                !selectedTag ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-100'
              }`}>전체</button>
            {allTags.slice(0, 10).map(tag => (
              <button key={tag} onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-all ${
                  selectedTag === tag ? 'bg-zinc-900 text-white' : 'text-zinc-500 hover:bg-zinc-100'
                }`}>{tag}</button>
            ))}
          </div>
        </div>
      )}

      {/* 인기 요청 */}
      <section className="max-w-5xl mx-auto px-6 pt-10 pb-4">
        <h2 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-indigo-600" /> 인기 요청
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          {POPULAR_REQUESTS.map((r, i) => (
            <button key={i}
              onClick={() => navigate(`/create?q=${encodeURIComponent(r.label)}`)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-zinc-200 text-left hover:border-zinc-300 hover:shadow-sm transition-all group">
              <span className="text-xl">{r.emoji}</span>
              <span className="text-[13px] text-zinc-700 font-medium leading-snug group-hover:text-zinc-900">{r.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 다른 사용자들의 브리핑 (관련 추천을 커뮤니티처럼 표시) */}
      {(relatedTopics.length > 0 || loadingRelated) && (() => {
        const fakeUsers = ['민지', '서윤', '준호', '하은', '도현', '예린', '시우', '소율']
        const fakeCounts = [342, 128, 567, 89, 231, 445, 176, 312]
        const fakePersonas = ['인사이트형', '요약형', '큐레이션형', '인사이트형']
        const fakeTimes = ['5분', '3분', '10분+', '5분']
        return (
          <section className="max-w-5xl mx-auto px-6 py-8">
            <h2 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" /> 다른 사용자들의 브리핑
            </h2>
            {loadingRelated ? (
              <div className="flex items-center gap-2 text-[13px] text-zinc-400 py-8">
                <Loader2 className="w-4 h-4 animate-spin" /> 커뮤니티 브리핑을 불러오고 있습니다...
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedTopics.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                    <button
                      onClick={() => navigate(`/create?q=${encodeURIComponent(item.topic)}`)}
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
                        <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                            <Users className="w-3 h-3" /> {fakeCounts[i % fakeCounts.length].toLocaleString()}명 구독
                          </span>
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {fakeTimes[i % fakeTimes.length]}
                          </span>
                          <span className="text-[11px] text-zinc-500 font-medium">{fakeUsers[i % fakeUsers.length]} 님</span>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        )
      })()}

      {/* 내 브리핑 이력 */}
      <section className="max-w-5xl mx-auto px-6 py-8">
        <h2 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-600" /> 내가 만든 브리핑
        </h2>

        {filteredHistory.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredHistory.map((item, i) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}>
                <Link to={`/briefing/${item.id}`}
                  className="flex flex-col rounded-2xl border border-zinc-200 overflow-hidden bg-white hover:shadow-lg transition-all duration-300 group">
                  <div className="p-5 flex-1">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {item.letter.topic_tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[11px] font-medium text-indigo-600">{tag}</span>
                      ))}
                    </div>
                    <h3 className="text-[16px] font-bold text-zinc-900 mb-1.5 group-hover:text-indigo-600 transition-colors leading-snug">{item.letter.title}</h3>
                    <p className="text-[13px] text-zinc-500 leading-relaxed line-clamp-2 mb-4">{item.letter.subtitle}</p>

                    {/* 첫 번째 섹션 미리보기 */}
                    {item.letter.sections[0] && (
                      <div className="bg-zinc-50 rounded-xl p-3.5 mb-4 border border-zinc-100">
                        <div className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                          {item.letter.sections[0].type === 'insight' ? '심층 분석' : item.letter.sections[0].type === 'summary' ? '핵심 요약' : '큐레이션'}
                        </div>
                        <p className="text-[13px] font-medium text-zinc-800 leading-snug mb-1">{item.letter.sections[0].title}</p>
                        <p className="text-[12px] text-zinc-500 line-clamp-2">{item.letter.sections[0].content?.replace(/\[.*?\]\(.*?\)/g, '').slice(0, 100)}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[11px] text-zinc-400 mt-auto">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{item.letter.reading_time_minutes}분</span>
                        <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" />{item.letter.sections.length}개 섹션</span>
                      </div>
                      <span>{new Date(item.createdAt).toLocaleDateString('ko-KR')}</span>
                    </div>
                  </div>

                  <div className="px-5 py-3 border-t border-zinc-100 flex items-center justify-between">
                    <span className="text-[12px] text-zinc-400">검색어: "{item.query}"</span>
                    <span className="text-[12px] font-semibold text-indigo-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                      읽기 <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-14 h-14 rounded-2xl bg-zinc-100 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-7 h-7 text-zinc-400" />
            </div>
            <p className="text-zinc-500 text-[15px] font-medium">아직 만든 브리핑이 없습니다.</p>
            <p className="text-zinc-400 text-[13px] mt-1 mb-6">주제를 입력해서 첫 브리핑을 만들어보세요.</p>
            <Link to="/create"
              className="inline-flex items-center gap-2 h-11 px-7 bg-zinc-900 text-white text-[14px] font-semibold rounded-full hover:bg-zinc-800 transition-all">
              <Sparkles className="w-4 h-4" /> 브리핑 만들기
            </Link>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 p-8 md:p-14 text-center">
          <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)' }} />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">다른 주제가 궁금하다면</h2>
            <p className="text-[15px] text-zinc-400 mb-8 leading-relaxed">한 문장이면 나만의 맞춤 브리핑을 만들 수 있습니다.</p>
            <Link to="/create"
              className="inline-flex items-center gap-2 h-12 px-8 bg-white text-zinc-900 text-[15px] font-bold rounded-full hover:bg-zinc-100 transition-all">
              <Sparkles className="w-4 h-4" /> 새 브리핑 만들기
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
