import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft, Share2, MoreHorizontal, Zap, Eye, Bookmark, Clock,
  Mic, ThumbsUp, Sparkles
} from 'lucide-react'
import { useState, useMemo, useEffect } from 'react'
import { motion } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import { useSearchHistory } from '../hooks/useSearchHistory'
import { suggestRelated, type RelatedSuggestion } from '../api/curix'

// 토픽 기반 그라데이션
const TAG_GRADIENTS: Record<string, string> = {
  'AI': 'from-indigo-900 via-indigo-800 to-violet-900',
  '테크': 'from-blue-900 via-blue-800 to-cyan-900',
  '스타트업': 'from-violet-900 via-purple-800 to-fuchsia-900',
  '핀테크': 'from-slate-800 via-slate-700 to-zinc-800',
  '금융': 'from-emerald-900 via-emerald-800 to-teal-900',
  '투자': 'from-amber-900 via-amber-800 to-yellow-900',
  '마케팅': 'from-orange-900 via-orange-800 to-red-900',
  '디자인': 'from-pink-900 via-pink-800 to-rose-900',
}

function getGradient(tags: string[]): string {
  for (const tag of tags) if (TAG_GRADIENTS[tag]) return TAG_GRADIENTS[tag]
  return 'from-zinc-800 via-zinc-700 to-zinc-900'
}

const CATEGORY_COLOR = 'text-indigo-500'

export default function BriefingDetail() {
  const { briefingId } = useParams()
  const navigate = useNavigate()
  const { history } = useSearchHistory()
  const item = history.find(h => h.id === briefingId)
  const [activeTab, setActiveTab] = useState<'overview' | 'simple' | 'opposite'>('overview')
  const [saved, setSaved] = useState(false)
  const [liked, setLiked] = useState(false)
  const [relatedTopics, setRelatedTopics] = useState<RelatedSuggestion[]>([])

  useEffect(() => {
    if (item) {
      suggestRelated(item.query, item.letter.topic_tags)
        .then(setRelatedTopics)
        .catch(() => {})
    }
  }, [item?.id])

  if (!item) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-400 mb-4">브리핑을 찾을 수 없습니다</p>
          <button onClick={() => navigate('/')} className="text-indigo-500 font-medium">홈으로 돌아가기</button>
        </div>
      </div>
    )
  }

  const { letter } = item
  const color = CATEGORY_COLOR
  const gradient = getGradient(letter.topic_tags)

  const sections = letter.sections.map(sec => ({
    title: sec.title || '',
    body: sec.content,
  }))

  return (
    <motion.div
      className="min-h-screen bg-[#f5f5f5]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-5xl mx-auto">
      {/* ═══ 히어로 — 그라데이션 배경 ═══ */}
      <div className={`relative w-full aspect-[4/3] sm:aspect-[16/9] sm:mt-16 sm:rounded-2xl sm:overflow-hidden bg-gradient-to-br ${gradient}`}>
        {/* 장식 패턴 */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 right-8 w-32 h-32 rounded-full border border-white/30" />
          <div className="absolute bottom-12 left-12 w-20 h-20 rounded-full border border-white/20" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* 상단 네비게이션 */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-14 sm:pt-16">
          <button onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-white">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 하단 메타 */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
          <div className="flex items-center gap-1.5 mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-white/80" />
            <span className="text-[12px] text-white/70 font-medium">CURIX AI 생성</span>
            <span className="text-[12px] text-white/40">·</span>
            <span className="text-[12px] text-white/70 font-medium">{letter.sources_count}개 소스</span>
          </div>
          <h1 className="text-[22px] sm:text-[28px] font-extrabold text-white leading-[1.2] tracking-tight mb-2">
            {letter.title}
          </h1>
          <p className="text-[14px] text-white/60 leading-relaxed line-clamp-2">{letter.subtitle}</p>
        </div>
      </div>

      {/* ═══ 탭 바 ═══ */}
      <div className="sticky top-12 sm:top-14 z-20 bg-[#f5f5f5] border-b border-zinc-200/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex gap-0">
          {[
            { key: 'overview' as const, label: '개요' },
            { key: 'simple' as const, label: '쉬운 설명' },
            { key: 'opposite' as const, label: '다른 시각' },
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-[14px] font-medium transition-colors border-b-2 ${
                activeTab === tab.key ? 'border-zinc-900 text-zinc-900' : 'border-transparent text-zinc-400'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ 본문 콘텐츠 ═══ */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-8">

        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            {/* 불릿 포인트 요약 */}
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6 mb-6">
              <div className="space-y-5">
                {sections.map((sec, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2 shrink-0" />
                    <div className="flex-1 min-w-0">
                      {sec.title && <p className="text-[14px] font-bold text-zinc-900 mb-1">{sec.title}</p>}
                      <div className="text-[15px] text-zinc-800 leading-relaxed">
                        <ReactMarkdown
                          components={{
                            p: ({ children }) => <p className="mb-0">{children}</p>,
                            strong: ({ children }) => <span className={`font-bold ${color}`}>{children}</span>,
                            a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className={`font-semibold ${color}`}>{children}</a>,
                          }}
                        >
                          {sec.body.split('\n').filter(l => l.trim()).slice(0, 3).join(' ')}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 인트로 */}
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6 mb-6">
              <p className="text-[12px] font-bold text-indigo-600 uppercase tracking-wider mb-3">인트로</p>
              <div className="text-[15px] text-zinc-600 leading-relaxed">
                <ReactMarkdown components={{
                  p: ({ children }) => <p className="mb-3">{children}</p>,
                  strong: ({ children }) => <strong className={`font-bold ${color}`}>{children}</strong>,
                  a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className={`font-semibold ${color} hover:underline`}>{children}</a>,
                }}>{letter.intro}</ReactMarkdown>
              </div>
            </div>

            {/* 전체 섹션 */}
            {sections.map((sec, i) => (
              <div key={i} className="mb-6">
                {sec.title && <h2 className="text-[18px] font-bold text-zinc-900 mb-3">{sec.title}</h2>}
                <div className="prose max-w-none">
                  <ReactMarkdown
                    components={{
                      h2: ({ children }) => <h2 className="text-[18px] font-bold text-zinc-900 mt-8 mb-3">{children}</h2>,
                      h3: ({ children }) => <h3 className="text-[16px] font-bold text-zinc-900 mt-6 mb-2">{children}</h3>,
                      p: ({ children }) => <p className="text-[15px] text-zinc-600 leading-relaxed mb-4">{children}</p>,
                      strong: ({ children }) => <strong className={`font-bold ${color}`}>{children}</strong>,
                      a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className={`font-semibold ${color} hover:underline`}>{children}</a>,
                      ul: ({ children }) => <ul className="space-y-2 mb-4">{children}</ul>,
                      li: ({ children }) => (
                        <li className="flex gap-2.5 text-[15px] text-zinc-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 mt-2.5 shrink-0" />
                          <span>{children}</span>
                        </li>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-3 border-indigo-400 pl-4 my-4 text-zinc-500 italic">{children}</blockquote>
                      ),
                    }}
                  >
                    {sec.body}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {/* 아웃트로 */}
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6">
              <p className="text-[12px] font-bold text-zinc-400 uppercase tracking-wider mb-3">마무리</p>
              <div className="text-[15px] text-zinc-600 leading-relaxed">
                <ReactMarkdown components={{
                  p: ({ children }) => <p className="mb-3">{children}</p>,
                  a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className={`font-semibold ${color} hover:underline`}>{children}</a>,
                }}>{letter.outro}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'simple' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6">
              <h3 className="text-[16px] font-bold text-zinc-900 mb-3">쉽게 설명하면</h3>
              <p className="text-[15px] text-zinc-600 leading-relaxed">{letter.subtitle}</p>
              <div className="mt-4 p-4 bg-zinc-50 rounded-xl">
                <p className="text-[14px] text-zinc-500 leading-relaxed">
                  {sections[0]?.body.split('\n').filter(l => l.trim())[0] || letter.subtitle}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'opposite' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6">
              <h3 className="text-[16px] font-bold text-zinc-900 mb-3">다른 시각</h3>
              <p className="text-[14px] text-zinc-400 mb-4">이 주제에 대한 다양한 관점을 제공합니다</p>
              <div className="space-y-4">
                {letter.topic_tags.slice(0, 3).map((tag, i) => (
                  <div key={tag} className="p-4 bg-zinc-50 rounded-xl">
                    <span className={`text-[12px] font-bold ${color} mb-1 block`}>{tag}</span>
                    <p className="text-[14px] text-zinc-600 leading-relaxed">
                      {sections[i]?.body.split('\n').filter(l => l.trim())[0] || '관련 분석을 준비 중입니다.'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ═══ 메타 정보 바 ═══ */}
        <div className="flex items-center justify-between mt-6 py-4 border-t border-zinc-200/60">
          <div className="flex items-center gap-4 text-[12px] text-zinc-400">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{letter.reading_time_minutes}분</span>
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{letter.sources_count}개 소스</span>
            <span>검색어: {item.query}</span>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => setLiked(!liked)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                liked ? 'bg-indigo-50 text-indigo-600' : 'text-zinc-400 hover:bg-zinc-100'
              }`}>
              <ThumbsUp className="w-3.5 h-3.5" /> 유용해요
            </button>
            <button onClick={() => setSaved(!saved)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                saved ? 'bg-amber-50 text-amber-600' : 'text-zinc-400 hover:bg-zinc-100'
              }`}>
              <Bookmark className="w-3.5 h-3.5" /> 저장
            </button>
          </div>
        </div>

        {/* ═══ Related — AI 추천 ═══ */}
        {relatedTopics.length > 0 && (
          <div className="mt-8">
            <h2 className="text-[20px] font-bold text-zinc-900 mb-4">Related Stories</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {relatedTopics.map((topic, i) => (
                <Link key={i} to={`/create?q=${encodeURIComponent(topic.topic)}`}
                  className="bg-white rounded-2xl border border-zinc-200/80 p-4 hover:shadow-md transition-all group">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {topic.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[10px] font-medium text-indigo-600">{tag}</span>
                    ))}
                  </div>
                  <h4 className="text-[14px] font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors mb-1">{topic.title}</h4>
                  <p className="text-[12px] text-zinc-500 line-clamp-1">{topic.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Share */}
        <div className="mt-8 space-y-3 pb-24">
          <button className="w-full py-3.5 rounded-2xl bg-zinc-100 text-zinc-600 text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors">
            <Share2 className="w-4 h-4" /> Share...
          </button>
        </div>
      </div>
      </div>
    </motion.div>
  )
}
