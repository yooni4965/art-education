import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center px-6">
        <div className="text-[72px] font-semibold text-zinc-200 mb-4">404</div>
        <h1 className="text-[24px] font-semibold mb-2">페이지를 찾을 수 없습니다</h1>
        <p className="text-[15px] text-zinc-500 mb-8">요청하신 페이지가 존재하지 않거나 이동되었습니다.</p>
        <Link to="/" className="inline-flex items-center gap-2 h-11 px-6 bg-zinc-900 text-white text-[14px] font-semibold rounded-full hover:bg-zinc-800 transition-all">
          <ArrowLeft className="w-4 h-4" /> 홈으로 돌아가기
        </Link>
      </div>
    </div>
  )
}
