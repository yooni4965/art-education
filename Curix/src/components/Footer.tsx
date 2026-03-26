import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-zinc-900 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-[15px] font-semibold tracking-tight">CURIX</span>
            </Link>
            <p className="text-[13px] text-zinc-400 max-w-[280px] leading-relaxed">
              AI가 만드는 나만의 인텔리전스 브리핑.
              복잡한 설정 없이, 원하는 걸 말하면 됩니다.
            </p>
          </div>
          <div className="flex gap-16">
            <div className="flex flex-col gap-3">
              <h4 className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider">서비스</h4>
              <Link to="/create" className="text-[13px] text-zinc-500 hover:text-zinc-900 transition-colors">브리핑 만들기</Link>
              <Link to="/use-cases" className="text-[13px] text-zinc-500 hover:text-zinc-900 transition-colors">활용 사례</Link>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-[12px] font-semibold text-zinc-400 uppercase tracking-wider">법적 고지</h4>
              <span className="text-[13px] text-zinc-500">이용약관</span>
              <span className="text-[13px] text-zinc-500">개인정보처리방침</span>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-zinc-100 text-[12px] text-zinc-400">
          &copy; 2026 CURIX. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
