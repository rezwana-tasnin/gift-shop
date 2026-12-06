import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Star } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import { averageRating, getCategory } from '../data/products'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from './ui/Toast'

export default function ProductCard({ product, index = 0 }) {
  const { isWishlisted, toggleWishlist } = useWishlist()
  const toast = useToast()
  const saved = isWishlisted(product.id)
  const rating = averageRating(product)

  const onWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const added = toggleWishlist(product.id)
    toast(added ? 'Saved to wishlist' : 'Removed from wishlist', {
      type: added ? 'success' : 'info',
      description: product.name,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: Math.min(index % 4, 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-subtle">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-0"
          />
          <img
            src={product.images[1]}
            alt=""
            loading="lazy"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100"
          />

          <div className="absolute inset-x-3 top-3 flex items-start justify-between">
            {product.badge ? (
              <span className="rounded-full bg-surface/90 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ink backdrop-blur">
                {product.badge}
              </span>
            ) : !product.inStock ? (
              <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-canvas backdrop-blur">
                Sold out
              </span>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={onWishlist}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={saved}
              className="pressable flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-ink backdrop-blur hover:text-accent"
            >
              <motion.span key={String(saved)} initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
                <Heart className={`h-4 w-4 ${saved ? 'fill-accent text-accent' : ''}`} />
              </motion.span>
            </button>
          </div>

          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="flex h-10 items-center justify-center rounded-full bg-surface/95 text-xs font-semibold tracking-wide text-ink backdrop-blur">
              View details
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-1 px-0.5">
          <div className="flex items-center justify-between gap-2">
            <p className="eyebrow">{getCategory(product.category)?.label}</p>
            {rating ? (
              <span className="inline-flex items-center gap-1 text-xs text-ink-soft">
                <Star className="h-3 w-3 fill-current text-accent" />
                {rating.toFixed(1)}
              </span>
            ) : null}
          </div>
          <h3 className="text-[0.95rem] font-semibold text-ink transition-colors group-hover:text-accent">
            {product.name}
          </h3>
          <p className="text-sm text-ink-soft">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </motion.article>
  )
}
