import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Search, X } from 'lucide-react'
import { CATEGORIES } from '../data/products'
import { SORT_OPTIONS } from '../utils/filterProducts'

const pills = [{ id: 'all', label: 'All' }, ...CATEGORIES]

export default function FiltersBar({ query, onQueryChange, category, onCategoryChange, sort, onSortChange }) {
  const [draft, setDraft] = useState(query)

  useEffect(() => setDraft(query), [query])

  useEffect(() => {
    if (draft === query) return undefined
    const t = setTimeout(() => onQueryChange(draft), 350)
    return () => clearTimeout(t)
  }, [draft, query, onQueryChange])

  return (
    <div className="sticky top-16 z-30 -mx-5 border-y border-line bg-canvas/85 px-5 py-3 backdrop-blur-xl sm:top-[72px] sm:-mx-8 sm:px-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex min-w-0 gap-0.5 overflow-x-auto px-1">
          {pills.map((item) => {
            const active = category === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onCategoryChange(item.id)}
                aria-pressed={active}
                className={`relative shrink-0 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? 'text-canvas' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1 lg:w-52 lg:flex-none xl:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input
              type="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Search gifts…"
              aria-label="Search gifts"
              className="input h-10 rounded-full pl-10 pr-9"
            />
            {draft ? (
              <button
                type="button"
                onClick={() => {
                  setDraft('')
                  onQueryChange('')
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort products"
              className="input h-10 appearance-none rounded-full pl-4 pr-9"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          </div>
        </div>
      </div>
    </div>
  )
}
