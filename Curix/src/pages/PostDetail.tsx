import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Users, Calendar, Play, Pause, ArrowRight, Share2, Bookmark, ThumbsUp, ThumbsDown, Sparkles, ExternalLink, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import { feedPosts } from '../data/feedPosts'

export default function PostDetail() {
  const { postId } = useParams()
  const post = feedPosts.find(p => p.id === postId)
  const [audioPlaying, setAudioPlaying] = useState(false)
  const [audioProgress] = useState(0)
  const [liked, setLiked] = useState<null | 'up' | 'down'>(null)
  const [saved, setSaved] = useState(false)

  if (!post) return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center px-6">
        <div className="text-6xl font-bold text-zinc-200 mb-4">404</div>
        <h1 className="text-xl font-semibold mb-2">브리핑을 찾을 수 없습니다</h1>
        <p className="text-zinc-500 mb-6 text-sm">요청하신 브리핑이 존재하지 않거나 삭제되었습니다.</p>
        <Link to="/use-cases" className="inline-flex items-center gap-1.5 text-indigo-600 font-medium text-sm hover:underline">
          <ArrowLeft className="w-4 h-4" /> 활용 사례로 돌아가기
        </Link>
      </div>
    </div>
  )

  const related = feedPosts.filter(p => p.id !== post.id).slice(0, 3)
  const sectionTypeLabels: Record<string, string> = {
    insight: '심층 분석', summary: '핵심 요약', curation: '큐레이션', analysis: '분석 노트',
  }

  return (
    <div className="min-h-screen bg-white">
      {/* ═══ Sticky Header ═══ */}
      <div className="sticky top-16 z-20 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
        <div className="max-w-3xl mx-auto px-6 h-12 flex items-center justify-between">
          <Link to="/use-cases" className="flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> 목록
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

      {/* ═══ Hero Image ═══ */}
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 max-w-3xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-3">
            {post.topics.map(t => (
              <span key={t} className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[12px] font-medium text-white">{t}</span>
            ))}
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight tracking-tight">{post.title}</h1>
        </div>
      </div>

      {/* ═══ Meta Bar ═══ */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-5 border-b border-zinc-100 text-[13px] text-zinc-500">
          <span className="flex items-center gap-1.5 font-medium text-zinc-700">
            <div className="w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center text-[11px] font-bold text-zinc-600">
              {post.userName.charAt(0)}
            </div>
            {post.userName}
          </span>
          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.createdAt}</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readingTime} 읽기</span>
          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{post.subscriberCount.toLocaleString()}명 구독 중</span>
          <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-[11px] font-semibold text-zinc-600">{post.personaType}</span>
        </div>
      </div>

      {/* ═══ Summary Card + Audio ═══ */}
      <div className="max-w-3xl mx-auto px-6 py-6">
        <div className="rounded-2xl bg-zinc-50 border border-zinc-100 overflow-hidden">
          <div className="p-5 md:p-6">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="text-[12px] font-bold text-indigo-600 uppercase tracking-wider">이번 호 핵심</span>
            </div>
            <p className="text-[15px] text-zinc-700 leading-[1.8]">{post.summary}</p>
          </div>
          {/* Audio Player */}
          <div className="border-t border-zinc-100 px-5 py-3 flex items-center gap-3">
            <button onClick={() => setAudioPlaying(!audioPlaying)}
              className="w-9 h-9 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors shrink-0">
              {audioPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <div className="flex-1">
              <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-900 rounded-full transition-all" style={{ width: `${audioProgress}%` }} />
              </div>
            </div>
            <span className="text-[12px] text-zinc-400 shrink-0">{post.readingTime}</span>
          </div>
        </div>
      </div>

      {/* ═══ Article Content ═══ */}
      <article className="max-w-3xl mx-auto px-6 pb-12">
        {/* Intro */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-[16px] leading-[1.9] text-zinc-600 mb-10 first-letter:text-3xl first-letter:font-bold first-letter:text-zinc-900 first-letter:mr-1 first-letter:float-left first-letter:leading-[1]">
          {post.newsletterContent.intro}
        </motion.div>

        {/* Sections */}
        {post.newsletterContent.sections.map((section, i) => (
          <motion.section key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-12">

            {/* Section divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest">
                  {sectionTypeLabels[section.type] || section.type}
                </span>
                {section.title && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-zinc-300" />
                    <span className="text-[11px] font-medium text-zinc-400">Section {i + 1}</span>
                  </>
                )}
              </div>
              <div className="flex-1 h-px bg-zinc-100" />
            </div>

            {/* Section title */}
            {section.title && (
              <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight mb-5 leading-snug">
                {section.title}
              </h2>
            )}

            {/* Section body */}
            <div className="prose max-w-none">
              <ReactMarkdown>{section.content}</ReactMarkdown>
            </div>

            {/* Section feedback (per-section) */}
            <div className="flex items-center gap-2 mt-6 pt-4 border-t border-zinc-50">
              <span className="text-[11px] text-zinc-400 mr-1">이 섹션이 도움이 됐나요?</span>
              <button onClick={() => setLiked(liked === 'up' ? null : 'up')}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${liked === 'up' ? 'bg-emerald-50 text-emerald-600' : 'text-zinc-300 hover:text-zinc-500 hover:bg-zinc-50'}`}>
                <ThumbsUp className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setLiked(liked === 'down' ? null : 'down')}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${liked === 'down' ? 'bg-red-50 text-red-500' : 'text-zinc-300 hover:text-zinc-500 hover:bg-zinc-50'}`}>
                <ThumbsDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.section>
        ))}

        {/* Outro */}
        <div className="rounded-2xl bg-zinc-50 border border-zinc-100 p-5 md:p-6 mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[12px] font-bold text-zinc-500 uppercase tracking-wider">마무리</span>
          </div>
          <p className="text-[15px] text-zinc-600 leading-[1.8]">{post.newsletterContent.outro}</p>
        </div>

        {/* Sources */}
        <div className="mb-10">
          <h3 className="text-[13px] font-bold text-zinc-400 uppercase tracking-wider mb-4">참고 출처</h3>
          <div className="space-y-2">
            {post.sampleArticles.map((article, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100">
                <span className="w-5 h-5 rounded-full bg-zinc-200 flex items-center justify-center text-[10px] font-bold text-zinc-500 shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-zinc-800 leading-snug">{article.title}</p>
                  <p className="text-[12px] text-zinc-500 mt-0.5">{article.source}</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* ═══ CTA: 나도 만들기 ═══ */}
      <div className="border-t border-zinc-100 bg-zinc-50">
        <div className="max-w-3xl mx-auto px-6 py-14 text-center">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-zinc-900 mb-2">이런 브리핑을 받고 싶다면</h3>
          <p className="text-[14px] text-zinc-500 mb-6 leading-relaxed">한 문장이면 나만의 맞춤 브리핑을 만들 수 있습니다.<br />AI가 주제와 톤을 분석해 최적의 구성을 제안합니다.</p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/create"
              className="inline-flex items-center gap-2 h-11 px-7 bg-zinc-900 text-white text-[14px] font-semibold rounded-full hover:bg-zinc-800 transition-all">
              <Sparkles className="w-4 h-4" /> 브리핑 만들기
            </Link>
            <Link to={`/create?q=${encodeURIComponent(post.topics.join(' ') + ' 브리핑')}`}
              className="inline-flex items-center gap-2 h-11 px-7 bg-white border border-zinc-200 text-zinc-700 text-[14px] font-semibold rounded-full hover:border-zinc-300 hover:bg-zinc-50 transition-all">
              이 주제로 만들기 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* ═══ Related ═══ */}
      <div className="border-t border-zinc-100 bg-white">
        <div className="max-w-3xl mx-auto px-6 py-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-zinc-900">다른 브리핑도 둘러보세요</h3>
            <Link to="/use-cases" className="text-[13px] font-medium text-zinc-500 hover:text-zinc-900 flex items-center gap-1 transition-colors">
              전체 보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {related.map(r => (
              <Link key={r.id} to={`/post/${r.id}`}
                className="group rounded-xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-28 overflow-hidden">
                  <img src={r.image} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3">
                    <h4 className="text-[14px] font-bold text-white leading-snug">{r.title}</h4>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-[12px] text-zinc-500 line-clamp-2 leading-relaxed">{r.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[11px] text-zinc-400">{r.personaType} · {r.readingTime}</span>
                    <span className="text-[11px] font-medium text-indigo-600">읽기 →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
