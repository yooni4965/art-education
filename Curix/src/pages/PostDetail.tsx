import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft, Share2, MoreHorizontal, Zap, Eye, Bookmark, Clock,
  Mic, ThumbsUp
} from 'lucide-react'
import { useState, useMemo } from 'react'
import { motion } from 'motion/react'
import ReactMarkdown from 'react-markdown'
import { feedPosts } from '../data/feedPosts'

const CATEGORY_COLOR = 'text-indigo-500'

export default function PostDetail() {
  const { postId } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'overview' | 'simple' | 'opposite'>('overview')
  const [saved, setSaved] = useState(false)
  const [liked, setLiked] = useState(false)

  const post = feedPosts.find(p => p.id === postId)

  const relatedPosts = useMemo(() => {
    if (!post) return []
    return feedPosts.filter(p => p.id !== post.id).slice(0, 4)
  }, [post])

  if (!post) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-400 mb-4">브리핑을 찾을 수 없습니다</p>
          <button onClick={() => navigate('/')} className="text-indigo-500 font-medium">홈으로 돌아가기</button>
        </div>
      </div>
    )
  }

  const color = CATEGORY_COLOR

  // newsletterContent의 sections를 ArticleDetail 형식으로 변환
  const sections = post.newsletterContent.sections.map(sec => ({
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
      {/* ═══ 히어로 이미지 ═══ */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] sm:mt-16 sm:rounded-2xl sm:overflow-hidden">
        <img src={post.image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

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
            <Zap className="w-3.5 h-3.5 text-white/80" />
            <span className="text-[12px] text-white/70 font-medium">{post.createdAt}</span>
            <span className="text-[12px] text-white/40">·</span>
            <span className="text-[12px] text-white/70 font-medium">{post.subscriberCount.toLocaleString()} 구독</span>
          </div>
          <h1 className="text-[22px] sm:text-[28px] font-extrabold text-white leading-[1.2] tracking-tight mb-2">
            {post.title}
          </h1>
          <p className="text-[14px] text-white/60 leading-relaxed line-clamp-2">{post.description}</p>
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
                }}>{post.newsletterContent.intro}</ReactMarkdown>
              </div>
            </div>

            {/* 전체 섹션 콘텐츠 */}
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
              <p className="text-[15px] text-zinc-600 leading-relaxed">{post.newsletterContent.outro}</p>
            </div>
          </motion.div>
        )}

        {activeTab === 'simple' && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="bg-white rounded-2xl border border-zinc-200/80 p-5 sm:p-6">
              <h3 className="text-[16px] font-bold text-zinc-900 mb-3">쉽게 설명하면</h3>
              <p className="text-[15px] text-zinc-600 leading-relaxed">{post.summary}</p>
              <div className="mt-4 p-4 bg-zinc-50 rounded-xl">
                <p className="text-[14px] text-zinc-500 leading-relaxed">
                  {sections[0]?.body.split('\n').filter(l => l.trim())[0] || post.description}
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
                {post.topics.slice(0, 3).map((tag, i) => (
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
            <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{post.subscriberCount.toLocaleString()}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readingTime}</span>
            <span>{post.userName} · {post.personaType}</span>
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

        {/* ═══ Related Stories ═══ */}
        {relatedPosts.length > 0 && (
          <div className="mt-8">
            <h2 className="text-[20px] font-bold text-zinc-900 mb-4">Related Stories</h2>
            <div className="flex gap-3 overflow-x-auto no-scrollbar carousel-scroll pb-2">
              {relatedPosts.map(r => (
                <Link key={r.id} to={`/post/${r.id}`} className="w-[280px] sm:w-[320px] shrink-0">
                  <div className="particle-card rounded-2xl overflow-hidden">
                    <div className="relative w-full aspect-[4/3]">
                      <img src={r.image} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3.5">
                        <div className="flex items-center gap-1.5 mb-1.5">
                          <Zap className="w-3 h-3 text-white/70" />
                          <span className="text-[10px] text-white/60">{r.createdAt}</span>
                          <span className="text-[10px] text-white/40">·</span>
                          <span className="text-[10px] text-white/60">{r.subscriberCount.toLocaleString()} 구독</span>
                        </div>
                        <h3 className="text-[14px] font-bold text-white leading-snug line-clamp-2 mb-1">{r.title}</h3>
                        <p className="text-[12px] text-white/50 line-clamp-2">{r.description}</p>
                        <div className="mt-2">
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-white/10 text-[10px] text-white/70 border border-white/10">
                            <Mic className="w-2.5 h-2.5" /> {r.readingTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Share / Report */}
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
