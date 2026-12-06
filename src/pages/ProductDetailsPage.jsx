import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Check,
  Gift,
  Heart,
  Minus,
  PackageSearch,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import ProductGallery from '../components/ProductGallery'
import ProductCard from '../components/ProductCard'
import KeepsakePreview from '../components/KeepsakePreview'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import Reveal from '../components/ui/Reveal'
import PageMeta from '../components/ui/PageMeta'
import Accordion, { AccordionItem } from '../components/ui/Accordion'
import { ProductDetailSkeleton } from '../components/ui/Skeleton'
import { averageRating, getCategory } from '../data/products'
import { getProductById, getRelatedProducts } from '../hooks/useProducts'
import { useFakeLoading } from '../hooks/useFakeLoading'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../components/ui/Toast'
import { formatPrice } from '../utils/formatPrice'
import { wait } from '../utils/wait'

function Stars({ value, className = 'h-3.5 w-3.5' }) {
  return (
    <span className="inline-flex gap-0.5 text-accent" aria-label={`${value.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${className} ${n <= Math.round(value) ? 'fill-current' : 'opacity-30'}`} />
      ))}
    </span>
  )
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const product = getProductById(id)
  const loading = useFakeLoading([id], 600)

  if (loading) {
    return (
      <>
        <PageMeta title={product?.name ?? 'Loading'} />
        <ProductDetailSkeleton />
      </>
    )
  }

  if (!product) {
    return (
      <>
        <PageMeta title="Gift not found" />
        <EmptyState
          icon={PackageSearch}
          title="Gift not found"
          description="This keepsake may have moved or is no longer in the studio."
          actionLabel="Browse all gifts"
          actionTo="/shop"
        />
      </>
    )
  }

  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }) {
  const { addToCart, openCart } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const toast = useToast()

  const [variantId, setVariantId] = useState(product.variants[0]?.id)
  const [quantity, setQuantity] = useState(1)
  const [recipientName, setRecipientName] = useState('')
  const [wish, setWish] = useState(product.defaultWish)
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!added) return undefined
    const t = setTimeout(() => setAdded(false), 2000)
    return () => clearTimeout(t)
  }, [added])

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0]
  const category = getCategory(product.category)
  const rating = averageRating(product)
  const saved = isWishlisted(product.id)
  const related = getRelatedProducts(product)

  const handleAdd = async () => {
    setAdding(true)
    await wait(800)
    addToCart(product, { quantity, variantId, recipientName, wish })
    setAdding(false)
    setAdded(true)
    toast('Added to your bag', { description: `${quantity} × ${product.name} · ${variant.label}` })
    setTimeout(openCart, 250)
  }

  const handleWishlist = () => {
    const nowSaved = toggleWishlist(product.id)
    toast(nowSaved ? 'Saved to wishlist' : 'Removed from wishlist', { type: nowSaved ? 'success' : 'info' })
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast('Link copied', { type: 'info' })
    } catch {
      toast('Could not copy link', { type: 'error' })
    }
  }

  return (
    <div>
      <PageMeta title={product.name} />
      <Breadcrumbs
        items={[
          { to: '/', label: 'Home' },
          { to: '/shop', label: 'Shop' },
          { to: `/shop?category=${product.category}`, label: category?.label },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
        <ProductGallery images={product.images} name={product.name} badge={product.badge} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <div>
            <p className="eyebrow">{category?.label}</p>
            <h1 className="mt-3 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">{product.name}</h1>
            <a href="#reviews" className="mt-3 inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink">
              <Stars value={rating} />
              {rating.toFixed(1)} · {product.reviews.length} reviews
            </a>
            <div className="mt-5 flex items-baseline gap-3">
              <p className="text-2xl font-semibold text-ink">{formatPrice(product.price)}</p>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                  product.inStock ? 'text-success' : 'text-danger'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${product.inStock ? 'bg-success' : 'bg-danger'}`} />
                {product.inStock ? 'In stock · ships in 1–2 days' : 'Sold out · restocking soon'}
              </span>
            </div>
            <p className="mt-5 leading-relaxed text-ink-soft">{product.description}</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-ink">
              Colour <span className="font-normal text-ink-soft">— {variant.label}</span>
            </p>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((v) => {
                const active = v.id === variantId
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    aria-label={v.label}
                    aria-pressed={active}
                    title={v.label}
                    className={`pressable relative flex h-10 w-10 items-center justify-center rounded-full ring-offset-2 ring-offset-canvas ${
                      active ? 'ring-2 ring-ink' : 'ring-1 ring-line hover:ring-ink-faint'
                    }`}
                    style={{ background: v.hex }}
                  >
                    {active ? (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                        <Check className="h-4 w-4 text-white mix-blend-difference" />
                      </motion.span>
                    ) : null}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-3 rounded-3xl border border-line p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Gift className="h-4 w-4 text-accent" /> Personalize it
            </p>
            <input
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Recipient’s name"
              maxLength={24}
              aria-label="Recipient name"
              className="input"
            />
            <textarea
              rows={2}
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Your message"
              maxLength={90}
              aria-label="Personal message"
              className="input resize-none"
            />
            <p className="text-right text-[0.7rem] text-ink-faint">{wish.length}/90</p>
          </div>

          <KeepsakePreview
            previewType={product.previewType}
            recipientName={recipientName}
            customWish={wish}
            tint={variant.hex}
          />

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex h-13 items-center rounded-full border border-line">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-13 w-12 items-center justify-center text-ink-soft hover:text-ink"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <motion.span key={quantity} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-8 text-center font-semibold text-ink">
                {quantity}
              </motion.span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="flex h-13 w-12 items-center justify-center text-ink-soft hover:text-ink"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAdd}
              loading={adding}
              loadingText="Adding to bag…"
              disabled={!product.inStock}
            >
              {!product.inStock ? 'Sold out' : added ? (
                <>
                  <Check className="h-4 w-4" /> Added
                </>
              ) : (
                `Add to bag · ${formatPrice(product.price * quantity)}`
              )}
            </Button>
            <button
              type="button"
              onClick={handleWishlist}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
              className="pressable flex h-13 w-13 items-center justify-center rounded-full border border-line text-ink hover:border-ink"
            >
              <motion.span key={String(saved)} initial={{ scale: 0.5 }} animate={{ scale: [1.3, 1] }}>
                <Heart className={`h-5 w-5 ${saved ? 'fill-accent text-accent' : ''}`} />
              </motion.span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label="Copy link"
              className="pressable flex h-13 w-13 items-center justify-center rounded-full border border-line text-ink hover:border-ink"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { icon: Truck, label: 'Free delivery over ৳3,000' },
              { icon: RotateCcw, label: '7-day easy returns' },
              { icon: ShieldCheck, label: 'Secure checkout' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-2xl bg-subtle px-2 py-4">
                <Icon className="mx-auto h-5 w-5 text-ink-soft" strokeWidth={1.5} />
                <p className="mt-2 text-[0.7rem] leading-snug text-ink-soft">{label}</p>
              </div>
            ))}
          </div>

          <Accordion>
            <AccordionItem title="Details" defaultOpen>
              <ul className="list-disc space-y-1 pl-5">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </AccordionItem>
            <AccordionItem title="What’s in the box">
              <ul className="list-disc space-y-1 pl-5">
                {product.includes.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </AccordionItem>
            <AccordionItem title="Care">{product.care}</AccordionItem>
            <AccordionItem title="Delivery & returns">
              Dhaka delivery in 1–2 business days, nationwide in 3–5. Personalized items can be returned within 7
              days if they arrive damaged or incorrect. See our shipping page for full details.
            </AccordionItem>
          </Accordion>
        </motion.div>
      </div>

      <section id="reviews" className="scroll-mt-28 pt-24">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 className="mt-3 font-display text-4xl text-ink">What people say</h2>
            <div className="mt-6 flex items-center gap-4">
              <p className="font-display text-6xl text-ink">{rating.toFixed(1)}</p>
              <div>
                <Stars value={rating} className="h-4 w-4" />
                <p className="mt-1 text-sm text-ink-soft">Based on {product.reviews.length} reviews</p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {product.reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.08} className="rounded-3xl border border-line bg-surface p-6">
                <Stars value={r.rating} />
                <p className="mt-4 text-sm leading-relaxed text-ink">“{r.text}”</p>
                <p className="mt-4 text-xs font-semibold text-ink-soft">
                  {r.name} · <span className="font-normal text-ink-faint">Verified buyer</span>
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="pt-24">
        <Reveal className="mb-10">
          <p className="eyebrow">You may also like</p>
          <h2 className="mt-3 font-display text-4xl text-ink">More to love</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
