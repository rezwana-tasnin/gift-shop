import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Moon,
  Package,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { CATEGORIES } from '../data/products'
import { useOverlay } from '../hooks/useOverlay'
import Logo from './Logo'
import SearchOverlay from './SearchOverlay'
import { useToast } from './ui/Toast'

const iconBtn =
  'pressable relative flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-subtle'

function CountBadge({ count }) {
  return (
    <AnimatePresence>
      {count > 0 ? (
        <motion.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-on-accent"
        >
          {count}
        </motion.span>
      ) : null}
    </AnimatePresence>
  )
}

export default function Navbar({ transparent = false }) {
  const { totalItems, openCart } = useCart()
  const { count: wishCount } = useWishlist()
  const { resolvedTheme, toggleTheme } = useTheme()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.search])

  const solid = !transparent || scrolled || mobileOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          solid
            ? 'border-b border-line/80 bg-canvas/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container-page flex h-16 items-center gap-4 sm:h-[72px]">
          <button
            type="button"
            className={`${iconBtn} -ml-2 lg:hidden`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link to="/" aria-label="Gift Shop home" className="shrink-0">
            <Logo compact />
          </Link>

          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
            <TopLink to="/shop">Shop all</TopLink>
            <CategoriesMenu />
            <TopLink to="/about">Our story</TopLink>
            <TopLink to="/contact">Contact</TopLink>
          </nav>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
            <button type="button" className={iconBtn} onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              className={`${iconBtn} hidden sm:flex`}
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={resolvedTheme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {resolvedTheme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
                </motion.span>
              </AnimatePresence>
            </button>
            <Link to="/wishlist" className={`${iconBtn} hidden sm:flex`} aria-label="Wishlist">
              <Heart className="h-[18px] w-[18px]" />
              <CountBadge count={wishCount} />
            </Link>
            <AccountMenu />
            <button type="button" className={iconBtn} onClick={openCart} aria-label="Open cart">
              <ShoppingBag className="h-[18px] w-[18px]" />
              <CountBadge count={totalItems} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

function TopLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
          isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {children}
          {isActive ? (
            <motion.span layoutId="nav-active" className="absolute inset-x-3.5 -bottom-0.5 h-px bg-ink" />
          ) : null}
        </>
      )}
    </NavLink>
  )
}

function CategoriesMenu() {
  const [open, setOpen] = useState(false)
  const timer = useRef()

  const show = () => {
    clearTimeout(timer.current)
    setOpen(true)
  }
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 120)
  }

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onFocus={show}
        aria-expanded={open}
        className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
      >
        Occasions
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
          >
            <div className="grid grid-cols-[1fr_180px] gap-4 rounded-3xl border border-line bg-surface p-4 shadow-2xl shadow-black/10">
              <div className="grid grid-cols-2 gap-1">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    to={`/shop?category=${c.id}`}
                    onClick={() => setOpen(false)}
                    className="group rounded-2xl p-3 transition-colors hover:bg-subtle"
                  >
                    <p className="text-sm font-semibold text-ink group-hover:text-accent">{c.label}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-soft">{c.blurb}</p>
                  </Link>
                ))}
              </div>
              <Link
                to="/shop"
                onClick={() => setOpen(false)}
                className="group relative overflow-hidden rounded-2xl"
              >
                <img
                  src="/images/products/memory-box-1.jpg"
                  alt=""
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-3 left-3 text-sm font-semibold text-white">Shop all gifts →</span>
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function AccountMenu() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  const toast = useToast()

  useEffect(() => {
    if (!open) return undefined
    const onClick = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  if (!user) {
    return (
      <Link to="/login" className={iconBtn} aria-label="Sign in">
        <User className="h-[18px] w-[18px]" />
      </Link>
    )
  }

  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Account menu"
        className="pressable flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-bold text-on-accent"
      >
        {initials}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full mt-2 w-60 origin-top-right rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/10"
          >
            <div className="border-b border-line px-3 pb-3 pt-2">
              <p className="text-sm font-semibold text-ink">{user.name}</p>
              <p className="truncate text-xs text-ink-soft">{user.email}</p>
            </div>
            {[
              { to: '/account', label: 'My account', icon: User },
              { to: '/orders', label: 'Orders', icon: Package },
              { to: '/wishlist', label: 'Wishlist', icon: Heart },
            ].map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-soft transition hover:bg-subtle hover:text-ink"
              >
                <Icon className="h-4 w-4" /> {label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                logout()
                setOpen(false)
                toast('Signed out', { type: 'info' })
                navigate('/')
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink-soft transition hover:bg-subtle hover:text-danger"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function MobileMenu({ open, onClose }) {
  const close = useCallback(() => onClose(), [onClose])
  useOverlay(open, close)
  const { user } = useAuth()
  const { resolvedTheme, toggleTheme } = useTheme()

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={close}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-canvas"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Logo compact />
              <button type="button" onClick={close} className={iconBtn} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 py-6">
              <p className="eyebrow mb-3">Occasions</p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((c, i) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.04 }}
                  >
                    <Link
                      to={`/shop?category=${c.id}`}
                      className="block rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-ink transition hover:border-ink"
                    >
                      {c.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 space-y-1">
                {[
                  ['/shop', 'Shop all'],
                  ['/wishlist', 'Wishlist'],
                  ['/about', 'Our story'],
                  ['/faq', 'FAQ'],
                  ['/track-order', 'Track order'],
                  ['/contact', 'Contact'],
                ].map(([to, label]) => (
                  <Link key={to} to={to} className="block py-2.5 font-display text-2xl text-ink">
                    {label}
                  </Link>
                ))}
              </div>
            </nav>
            <div className="flex items-center justify-between border-t border-line px-5 py-4">
              <Link to={user ? '/account' : '/login'} className="text-sm font-semibold text-ink">
                {user ? `Hi, ${user.name.split(' ')[0]}` : 'Sign in / Create account'}
              </Link>
              <button type="button" onClick={toggleTheme} className={iconBtn} aria-label="Toggle theme">
                {resolvedTheme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
