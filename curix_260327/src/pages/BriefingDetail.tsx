import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Clock, FileText, Share2, Bookmark, Sparkles, ArrowRight, Loader2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import { useSearchHistory } from '../hooks/useSearchHistory'
import { suggestRelated, type RelatedSuggestion } from '../api/curix'

// 링크를 새 탭에서 열기 위한 커스텀 렌더러
const markdownComponents = {
  a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline underline-offset-2" {...props}>
      {children}
    </a>
  ),
}

export default function BriefingDetail() {
  const { briefingId } = useParams()
  const navigate = useNavigate()
  const { history } = useSearchHistory()
  const item = history.find(h => h.id === briefingId)
  const [saved, setSaved] = useState(false)
  const [relatedTopics, setRelatedTopics] = useState<RelatedSuggestion[]>([])
  const [loadingRelated, setLoadingRelated] = useState(false)

  useEffect(() => {
    if (item) {
      setLoadingRelated(true)
      suggestRelated(item.query, item.letter.topic_tags)
        .then(setRelatedTopics)
        .finally(() => setLoadingRelated(false))
    }
  }, [item?.id])

  if (!item) return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center px-6">
        <div className="text-6xl font-bold text-zinc-200 mb-4">404</div>
        <h1 className="text-xl font-semibold mb-2">브리핑을 찾을 수 없습니다</h1>
        <p className="text-zinc-500 mb-6 text-sm">요청하신 브리핑이 존재하지 않거나 삭제되었습니다.</p>
        <Link to="/" className="inline-flex items-center gap-1.5 text-indigo-600 font-medium text-sm hover:underline">
          <ArrowLeft className="w-4 h-4" /> 홈으로 돌아가기
        </Link>
      </div>
    </div>
  )

  const { letter } = item
  const sectionTypeLabels: Record<string, string> = {
    insight: '심층 분석', summary: '핵심 요약', curation: '큐레이션', analysis: '분석 노트',
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <div className="sticky top-16 z-20 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
        <div className="max-w-3xl mx-auto px-6 h-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> 피드
          </Link>
          <div className="flex items-center gap-1">
            <button onClick={() => setSaved(!saved)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${saved ? 'text-indigo-600 bg-indigo-50' : 'text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50'}`}>
              <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
            </button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-400 hover:text-zinc-600 hover:bg-zinc-50 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="max-w-3xl mx-auto px-6 pt-10 pb-6">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {letter.topic_tags.map(tag => (
            <span key={tag} className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-[12px] font-medium text-indigo-600">{tag}</span>
          ))}
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-zinc-900 tracking-tight leading-tight mb-3">{letter.title}</h1>
        <p className="text-[15px] text-zinc-500 mb-5">{letter.subtitle}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 border-t border-b border-zinc-100 text-[13px] text-zinc-500">
          <span className="flex items-center gap-1.5 font-medium text-zinc-700">
            <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-indigo-600" />
            </div>
            CURIX AI
          </span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{letter.reading_time_minutes}분 읽기</span>
          <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" />{letter.sources_count}개 소스</span>
          <span className="text-zinc-400">{new Date(item.createdAt).toLocaleDateString('ko-KR')}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="max-w-3xl mx-auto px-6 py-4">
        <div className="rounded-2xl bg-zinc-50 border border-zinc-100 p-5 md:p-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-[12px] font-bold text-indigo-600 uppercase tracking-wider">인트로</span>
          </div>
          <div className="prose prose-sm max-w-none text-[15px] text-zinc-700 leading-[1.8]">
            <ReactMarkdown components={markdownComponents}>{letter.intro}</ReactMarkdown>
          </div>
        </div>
      </div>

      {/* Sections */}
      <article className="max-w-3xl mx-auto px-6 pb-12">
        {letter.sections.map((section, i) => (
          <motion.section key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-12 mt-8">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest">
                {sectionTypeLabels[section.type] || section.type}
              </span>
              {section.title && (
                <>
                  <span className="w-1 h-1 rounded-full bg-zinc-300" />
                  <span className="text-[11px] font-medium text-zinc-400">Section {i + 1}</span>
                </>
              )}
              <div className="flex-1 h-px bg-zinc-100" />
            </div>

            {section.title && (
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight mb-5 leading-snug">
                {section.title}
              </h2>
            )}

            <div className="prose max-w-none">
              <ReactMarkdown components={markdownComponents}>{section.content}</ReactMarkdown>
            </div>
          </motion.section>
        ))}

        {/* Outro */}
        <div className="rounded-2xl bg-zinc-50 border border-zinc-100 p-5 md:p-6 mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[12px] font-bold text-zinc-500 uppercase tracking-wider">마무리</span>
          </div>
          <div className="prose prose-sm max-w-none text-[15px] text-zinc-600 leading-[1.8]">
            <ReactMarkdown components={markdownComponents}>{letter.outro}</ReactMarkdown>
          </div>
        </div>

        {/* Meta */}
        <div className="text-center py-6 border-t border-zinc-100">
          <p className="text-[12px] text-zinc-400 mb-1">{letter.sources_count}개 소스에서 수집 · CURIX AI 생성</p>
          <p className="text-[12px] text-zinc-300">검색어: "{item.query}"</p>
        </div>
      </article>

      {/* Related Briefings */}
      <div className="border-t border-zinc-100 bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <div className="mb-6">
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-1">Related</p>
            <h3 className="text-xl font-bold text-zinc-900">관련 브리핑 추천</h3>
          </div>

          {loadingRelated ? (
            <div className="flex items-center gap-2 text-[13px] text-zinc-400">
              <Loader2 className="w-4 h-4 animate-spin" /> 관련 주제를 찾고 있습니다...
            </div>
          ) : relatedTopics.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-3">
              {relatedTopics.map((topic, i) => (
                <motion.button key={i}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  onClick={() => navigate(`/?q=${encodeURIComponent(topic.topic)}`)}
                  className="text-left p-4 rounded-xl border border-zinc-200 hover:border-indigo-200 hover:shadow-md transition-all group">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {topic.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-full bg-indigo-50 text-[10px] font-medium text-indigo-600">{tag}</span>
                    ))}
                  </div>
                  <h4 className="text-[14px] font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors mb-1">{topic.title}</h4>
                  <p className="text-[12px] text-zinc-500 line-clamp-1 mb-2">{topic.subtitle}</p>
                  <span className="text-[11px] font-medium text-indigo-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                    <Sparkles className="w-3 h-3" /> 브리핑 생성하기 <ArrowRight className="w-3 h-3" />
                  </span>
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Link to="/"
                className="inline-flex items-center gap-2 h-11 px-7 bg-zinc-900 text-white text-[14px] font-semibold rounded-full hover:bg-zinc-800 transition-all">
                <Sparkles className="w-4 h-4" /> 새 브리핑 만들기
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
