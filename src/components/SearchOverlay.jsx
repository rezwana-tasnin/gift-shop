import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { products } from '../data/products'
import { filterProducts } from '../utils/filterProducts'
import { formatPrice } from '../utils/formatPrice'
import { useOverlay } from '../hooks/useOverlay'

const SUGGESTIONS = ['Candle', 'Wedding', 'Journal', 'Flowers', 'Mug']

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()
  useOverlay(open, onClose)

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [open])

  const results = useMemo(
    () => (query.trim() ? filterProducts(products, { query }).slice(0, 5) : []),
    [query],
  )

  const submit = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`)
    onClose()
  }

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative border-b border-line bg-canvas"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
          >
            <div className="container-page py-6 sm:py-10">
              <form onSubmit={submit} className="flex items-center gap-3 border-b-2 border-ink pb-3">
                <Search className="h-6 w-6 shrink-0 text-ink-soft" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search gifts, occasions…"
                  aria-label="Search products"
                  className="w-full bg-transparent font-display text-3xl text-ink outline-none placeholder:text-ink-faint sm:text-4xl"
                />
                <button
                  type="button"
                  onClick={onClose}
                  className="pressable flex h-10 w-10 shrink-0 items-center justify-center rounded-full hover:bg-subtle"
                  aria-label="Close search"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>

              <div className="mt-6 min-h-24">
                {!query.trim() ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="eyebrow mr-2">Popular</span>
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQuery(s)}
                        className="pressable rounded-full border border-line px-4 py-1.5 text-sm text-ink-soft hover:border-ink hover:text-ink"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                ) : results.length ? (
                  <ul className="divide-y divide-line">
                    {results.map((p, i) => (
                      <motion.li
                        key={p.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <Link
                          to={`/product/${p.id}`}
                          onClick={onClose}
                          className="group flex items-center gap-4 py-3"
                        >
                          <img src={p.images[0]} alt="" className="h-14 w-12 rounded-lg object-cover" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-semibold text-ink group-hover:text-accent">{p.name}</p>
                            <p className="truncate text-sm text-ink-soft">{p.tagline}</p>
                          </div>
                          <span className="text-sm text-ink-soft">{formatPrice(p.price)}</span>
                        </Link>
                      </motion.li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={submit}
                        className="group flex items-center gap-2 pt-4 text-sm font-semibold text-ink"
                      >
                        See all results <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </button>
                    </li>
                  </ul>
                ) : (
                  <p className="text-sm text-ink-soft">No gifts match “{query}”. Try another word.</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
