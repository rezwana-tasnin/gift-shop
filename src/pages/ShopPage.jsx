import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { SearchX } from 'lucide-react'
import FiltersBar from '../components/FiltersBar'
import ProductCard from '../components/ProductCard'
import { ProductGridSkeleton } from '../components/ui/Skeleton'
import EmptyState from '../components/ui/EmptyState'
import PageMeta from '../components/ui/PageMeta'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import { getCategory } from '../data/products'
import { useProducts } from '../hooks/useProducts'

export default function ShopPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = getCategory(params.get('category')) ? params.get('category') : 'all'
  const sort = params.get('sort') ?? 'featured'
  const { filteredProducts, loading } = useProducts({ query, category, sort })
  const activeCategory = getCategory(category)

  const update = useCallback(
    (key, value, fallback) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (!value || value === fallback) next.delete(key)
          else next.set(key, value)
          return next
        },
        { replace: true },
      )
    },
    [setParams],
  )

  const onQueryChange = useCallback((v) => update('q', v.trim(), ''), [update])

  const title = activeCategory ? activeCategory.label : 'All gifts'

  return (
    <div>
      <PageMeta title={query ? `Search: ${query}` : title} />
      <Breadcrumbs
        items={[
          { to: '/', label: 'Home' },
          { to: '/shop', label: 'Shop' },
          ...(activeCategory ? [{ label: activeCategory.label }] : []),
        ]}
      />

      <header className="pb-10 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-display text-5xl leading-none text-ink sm:text-7xl">{title}</h1>
            <p className="mt-4 max-w-lg text-ink-soft">
              {activeCategory?.blurb ?? 'Every keepsake in the studio — personalized, wrapped and ready to make someone’s day.'}
            </p>
          </motion.div>
        </AnimatePresence>
      </header>

      <FiltersBar
        query={query}
        onQueryChange={onQueryChange}
        category={category}
        onCategoryChange={(v) => update('category', v, 'all')}
        sort={sort}
        onSortChange={(v) => update('sort', v, 'featured')}
      />

      <div className="flex items-center justify-between py-6 text-sm text-ink-soft">
        <span>
          {loading ? 'Loading gifts…' : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'gift' : 'gifts'}`}
          {query ? (
            <>
              {' '}
              for <span className="font-semibold text-ink">“{query}”</span>
            </>
          ) : null}
        </span>
      </div>

      {loading ? (
        <ProductGridSkeleton count={8} />
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Nothing found"
          description="No gifts match those filters. Try a different word or browse every occasion."
          actionLabel="Clear filters"
          onAction={() => setParams({}, { replace: true })}
        />
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {filteredProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  )
}
