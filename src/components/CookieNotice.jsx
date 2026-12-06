import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function CookieNotice() {
  const [dismissed, setDismissed] = useLocalStorage('gift-shop-cookies', false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {ready && !dismissed ? (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-4 right-4 z-[55] max-w-sm rounded-2xl border border-line bg-surface p-5 shadow-2xl shadow-black/10 sm:right-auto"
          role="region"
          aria-label="Cookie notice"
        >
          <p className="text-sm font-semibold text-ink">A small note on cookies</p>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
            We use local storage to remember your bag, wishlist and theme. Nothing is sold or shared. Read our{' '}
            <Link to="/privacy" className="text-accent underline underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="pressable h-9 rounded-full bg-ink px-4 text-xs font-semibold text-canvas hover:bg-accent hover:text-on-accent"
            >
              Sounds good
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="pressable h-9 rounded-full px-4 text-xs font-semibold text-ink-soft hover:bg-subtle"
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
