import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import CartDrawer from './CartDrawer'
import CookieNotice from './CookieNotice'
import ScrollToTop from './ui/ScrollToTop'

export default function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  const isHome = location.pathname === '/'

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar transparent={isHome} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={isHome ? '' : 'container-page pb-8 pt-24 sm:pt-28'}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <CartDrawer />
      <CookieNotice />
    </div>
  )
}
