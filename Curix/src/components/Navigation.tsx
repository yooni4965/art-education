import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Sparkles, Menu, X, LayoutList, Search, Compass, FileText, Clock } from 'lucide-react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [expanded, setExpanded] = useState(true)
  const location = useLocation()

  useEffect(() => {
    let lastY = 0
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 10)
      if (y <= 30) {
        setExpanded(true)
      } else if (y > lastY + 5) {
        setExpanded(false)
      } else if (y < lastY - 15) {
        setExpanded(true)
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  const navLinks = [
    { to: '/use-cases', label: '탐색' },
  ]

  const bottomTabs = [
    { to: '/', icon: LayoutList },
    { to: '/use-cases', icon: Compass },
    { to: '/my-briefs', icon: FileText },
    { to: '/history', icon: Clock },
  ]

  return (
    <>
      {/* ═══ 상단 헤더 ═══ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#f5f5f5]/90 backdrop-blur-xl border-b border-zinc-200/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
            : 'bg-[#f5f5f5]'
        }`}
      >
        <nav className="max-w-[1200px] mx-auto px-4 sm:px-6 h-12 sm:h-14 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-[17px] font-bold tracking-tight text-zinc-900">CURIX</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-[14px] font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-zinc-900 bg-zinc-200/60'
                    : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full hover:bg-zinc-200/60 transition-colors text-zinc-600"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="md:hidden bg-[#f5f5f5] border-t border-zinc-200/60 animate-fade-up">
            <div className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-3 rounded-xl text-[15px] font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ═══ Particle 하단 바 (모바일) ═══ */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 pointer-events-none safe-area-bottom"
        style={{ paddingBottom: '16px' }}
      >
        <div className="flex items-center gap-3 justify-between px-4">

          {/* ── pill container ── */}
          <div
            className="pointer-events-auto relative overflow-hidden transition-all duration-[450ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
            style={{
              height: '50px',
              width: expanded ? '280px' : '50px',
              borderRadius: '100px',
              background: 'rgba(245,245,245,0.85)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(0,0,0,0.12)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            }}
          >
            {/* 펼쳐진: 4개 아이콘 */}
            <div
              className="absolute inset-0 flex items-center transition-opacity duration-300"
              style={{
                padding: '4px 5px',
                opacity: expanded ? 1 : 0,
                pointerEvents: expanded ? 'auto' : 'none',
              }}
            >
              <div className="flex items-center justify-between w-full h-full">
                {bottomTabs.map(tab => {
                  const isActive = tab.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(tab.to)
                  const Icon = tab.icon
                  return (
                    <Link
                      key={tab.to}
                      to={tab.to}
                      className="flex items-center justify-center transition-all duration-200"
                      style={{
                        width: isActive ? '72px' : '42px',
                        height: '42px',
                        borderRadius: isActive ? '100px' : '50%',
                        background: isActive ? '#2a2a2a' : 'transparent',
                        color: isActive ? '#fff' : '#1a1a1a',
                      }}
                    >
                      <Icon
                        style={{ width: '22px', height: '22px' }}
                        strokeWidth={isActive ? 2 : 1.8}
                      />
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* 접힌: 피드 아이콘 */}
            <Link
              to="/"
              className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
              style={{
                opacity: expanded ? 0 : 1,
                pointerEvents: expanded ? 'none' : 'auto',
                color: '#1a1a1a',
              }}
            >
              <LayoutList style={{ width: '22px', height: '22px' }} strokeWidth={1.8} />
            </Link>
          </div>

          {/* ── 검색 버튼 ── */}
          <Link
            to="/create"
            className="pointer-events-auto shrink-0 flex items-center justify-center"
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '100px',
              background: 'rgba(245,245,245,0.85)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(0,0,0,0.12)',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              color: '#1a1a1a',
            }}
          >
            <Search style={{ width: '22px', height: '22px' }} strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </>
  )
}
