import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { FileText, Clock, Trash2, ChevronRight, Plus, Tag } from 'lucide-react'
import { useSearchHistory } from '../hooks/useSearchHistory'

export default function MyBriefs() {
  const { history, removeFromHistory, clearHistory } = useSearchHistory()
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const allTags = [...new Set(history.flatMap(item => item.letter?.topic_tags || item.topics || []))]

  const filtered = selectedTag
    ? history.filter(item => (item.letter?.topic_tags || item.topics || []).includes(selectedTag))
    : history

  return (
    <div className="relative bg-[#f0f2f5] min-h-screen pb-24 sm:pb-12">

      {/* 헤더 */}
      <div className="pt-16 sm:pt-20 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight text-zinc-900 leading-tight">
            내 브리프
          </h1>
          {history.length > 0 && (
            <span className="text-[12px] text-zinc-400">{history.length}개</span>
          )}
        </div>
        <p className="text-[12px] sm:text-[13px] text-zinc-400 mb-4">
          내가 만든 브리프 레터를 모아볼 수 있어요
        </p>

        {/* 태그 필터 */}
        {allTags.length > 0 && (
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-3 mb-2">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all ${
                !selectedTag ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200/80 text-zinc-500'
              }`}
            >
              전체
            </button>
            {allTags.slice(0, 8).map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all ${
                  selectedTag === tag ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200/80 text-zinc-500'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 브리프 리스트 */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {filtered.length > 0 ? (
          <div className="space-y-2.5">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <Link
                  to={`/briefing/${item.id}`}
                  className="flex items-start gap-3.5 p-4 bg-white rounded-2xl border border-zinc-200/80 hover:shadow-md transition-all group"
                >
                  {/* 아이콘 */}
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-5 h-5 text-indigo-500" />
                  </div>

                  {/* 내용 */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] sm:text-[15px] font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors mb-1 line-clamp-1">
                      {item.letter?.title || item.query}
                    </h3>
                    <p className="text-[12px] text-zinc-500 line-clamp-1 mb-2">
                      {item.letter?.subtitle || ''}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      {(item.letter?.topic_tags || item.topics || []).slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded-full bg-zinc-100 text-[10px] font-medium text-zinc-500">
                          {tag}
                        </span>
                      ))}
                      <span className="flex items-center gap-1 text-[11px] text-zinc-400">
                        <Clock className="w-3 h-3" />
                        {item.letter?.reading_time_minutes ? `${item.letter.reading_time_minutes}분` : item.readingTime}
                      </span>
                    </div>
                  </div>

                  {/* 화살표 */}
                  <ChevronRight className="w-4 h-4 text-zinc-300 shrink-0 mt-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          /* 빈 상태 */
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-zinc-100 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-zinc-300" />
            </div>
            <h2 className="text-[16px] font-bold text-zinc-900 mb-2">아직 만든 브리프가 없어요</h2>
            <p className="text-[13px] text-zinc-400 mb-6">관심 있는 주제로 첫 브리프를 만들어보세요</p>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 h-11 px-6 bg-zinc-900 text-white text-[14px] font-semibold rounded-full hover:bg-zinc-800 active:scale-[0.97] transition-all"
            >
              <Plus className="w-4 h-4" /> 브리프 만들기
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
