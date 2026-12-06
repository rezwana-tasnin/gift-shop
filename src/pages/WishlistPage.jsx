import { Heart } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'
import EmptyState from '../components/ui/EmptyState'
import PageMeta from '../components/ui/PageMeta'
import { ProductGridSkeleton } from '../components/ui/Skeleton'
import { useFakeLoading } from '../hooks/useFakeLoading'

export default function WishlistPage() {
  const { items } = useWishlist()
  const loading = useFakeLoading([], 550)

  return (
    <div>
      <PageMeta title="Wishlist" />
      <p className="eyebrow">Saved for later</p>
      <h1 className="mt-3 font-display text-5xl text-ink sm:text-7xl">Wishlist</h1>
      <p className="mt-4 text-ink-soft">
        {items.length} {items.length === 1 ? 'keepsake' : 'keepsakes'} you love.
      </p>
      <div className="mt-12">
        {loading ? (
          <ProductGridSkeleton count={Math.max(4, Math.min(items.length, 8))} />
        ) : items.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Heart}
            title="Nothing saved yet"
            description="Tap the heart on any gift to keep it here for later."
            actionLabel="Discover gifts"
            actionTo="/shop"
          />
        )}
      </div>
    </div>
  )
}
