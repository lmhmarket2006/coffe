import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { Menu, X, Globe, Coffee, LayoutDashboard, LogOut, ShoppingBag } from 'lucide-react'

export default function Navbar({ onCartOpen }) {
  const { t, toggleLang } = useLanguage()
  const { user, signOut } = useAuth()
  const { totalItems } = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/menu', label: t.nav.menu },
    { path: '/reserve', label: t.nav.reserve },
    { path: '/about', label: t.nav.about },
  ]

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
    setOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-b border-[#eee]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <Coffee className="w-6 h-6 text-[#111]" />
            <span className="text-xl font-bold text-[#111] tracking-tight">
              {t.hero.title}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-[#111] border-b-2 border-[#111]'
                    : 'text-[#666] hover:text-[#111]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <Link
                to="/admin"
                className={`px-4 py-2 text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  isActive('/admin')
                    ? 'text-[#111] border-b-2 border-[#111]'
                    : 'text-[#666] hover:text-[#111]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                {t.nav.admin}
              </Link>
            )}

            <div className="w-px h-5 bg-[#ddd] mx-3" />

            {/* Cart Button */}
            <button
              onClick={onCartOpen}
              className="relative p-2.5 text-[#111] hover:bg-[#f5f5f5] rounded-[10px] transition-all"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -end-1 w-5 h-5 rounded-full bg-[#111] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={toggleLang}
              className="btn-outline !px-3 !py-1.5 !text-xs !border-[1.5px]"
            >
              <Globe className="w-3.5 h-3.5" />
              {t.nav.language}
            </button>

            {user && (
              <button
                onClick={handleSignOut}
                className="btn-outline !px-3 !py-1.5 !text-xs !border-[1.5px] !border-red-400 !text-red-500 hover:!bg-red-500 hover:!text-white hover:!border-red-500"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile: cart + menu */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onCartOpen}
              className="relative p-2 text-[#111]"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -end-1 w-5 h-5 rounded-full bg-[#111] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-[#111]"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-[#eee] animate-slide-in">
          <div className="px-6 py-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 text-sm font-semibold transition-all ${
                  isActive(link.path)
                    ? 'text-[#111] bg-[#f5f5f5]'
                    : 'text-[#666] hover:text-[#111]'
                } rounded-[10px]`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-all ${
                  isActive('/admin')
                    ? 'text-[#111] bg-[#f5f5f5]'
                    : 'text-[#666] hover:text-[#111]'
                } rounded-[10px]`}
              >
                <LayoutDashboard className="w-4 h-4" />
                {t.nav.admin}
              </Link>
            )}

            <div className="pt-4 border-t border-[#eee] space-y-2">
              <button
                onClick={() => { toggleLang(); setOpen(false) }}
                className="btn-outline w-full !text-sm"
              >
                <Globe className="w-4 h-4" />
                {t.nav.language}
              </button>

              {user && (
                <button
                  onClick={handleSignOut}
                  className="btn-outline w-full !text-sm !border-red-400 !text-red-500 hover:!bg-red-500 hover:!text-white"
                >
                  <LogOut className="w-4 h-4" />
                  {t.lang === 'ar' ? 'تسجيل خروج' : 'Sign Out'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
