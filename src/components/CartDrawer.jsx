import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useOverlay } from '../hooks/useOverlay'
import { formatPrice } from '../utils/formatPrice'
import { wait } from '../utils/wait'
import Button from './ui/Button'
import Spinner from './ui/Spinner'

export const FREE_SHIPPING_AT = 3000

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, totalPrice, totalItems } = useCart()
  const navigate = useNavigate()
  const [checkingOut, setCheckingOut] = useState(false)
  useOverlay(isCartOpen, closeCart)

  const remaining = Math.max(0, FREE_SHIPPING_AT - totalPrice)
  const progress = Math.min(100, (totalPrice / FREE_SHIPPING_AT) * 100)

  const goCheckout = async () => {
    setCheckingOut(true)
    await wait(700)
    setCheckingOut(false)
    closeCart()
    navigate('/checkout')
  }

  return (
    <AnimatePresence>
      {isCartOpen ? (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-canvas shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <div>
                <h2 className="font-display text-2xl text-ink">Your bag</h2>
                <p className="text-xs text-ink-soft">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="pressable flex h-10 w-10 items-center justify-center rounded-full hover:bg-subtle"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-subtle text-ink-soft">
                  <ShoppingBag className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <p className="font-display text-3xl text-ink">Your bag is empty</p>
                <p className="mt-2 text-sm text-ink-soft">Find something lovely for someone lovely.</p>
                <Button
                  className="mt-6"
                  onClick={() => {
                    closeCart()
                    navigate('/shop')
                  }}
                >
                  Start shopping
                </Button>
              </div>
            ) : (
              <>
                <div className="border-b border-line px-6 py-4">
                  <p className="flex items-center gap-2 text-xs text-ink-soft">
                    <Truck className="h-4 w-4" />
                    {remaining > 0 ? (
                      <>
                        Add <span className="font-semibold text-ink">{formatPrice(remaining)}</span> for free delivery
                      </>
                    ) : (
                      <span className="font-semibold text-success">You’ve unlocked free delivery</span>
                    )}
                  </p>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-subtle">
                    <motion.div
                      className="h-full rounded-full bg-accent"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartLine key={item.lineId} item={item} />
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className="space-y-4 border-t border-line px-6 py-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ink-soft">Subtotal</span>
                    <motion.span
                      key={totalPrice}
                      initial={{ opacity: 0.4, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-lg font-semibold text-ink"
                    >
                      {formatPrice(totalPrice)}
                    </motion.span>
                  </div>
                  <p className="text-xs text-ink-faint">Delivery and gift wrap options at checkout.</p>
                  <Button
                    className="w-full"
                    size="lg"
                    loading={checkingOut}
                    loadingText="Preparing checkout…"
                    onClick={goCheckout}
                  >
                    Checkout
                  </Button>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="link-underline mx-auto block text-xs font-semibold text-ink-soft hover:text-ink"
                  >
                    Continue shopping
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}

export function CartLine({ item, compact = false }) {
  const { updateQuantity, removeFromCart } = useCart()
  const [busy, setBusy] = useState(null)

  const run = async (kind, fn) => {
    setBusy(kind)
    await wait(450)
    fn()
    setBusy(null)
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.25 } }}
      className={`flex gap-4 ${busy === 'remove' ? 'opacity-50' : ''}`}
    >
      <img
        src={item.image}
        alt={item.name}
        className={`${compact ? 'h-20 w-16' : 'h-24 w-20'} shrink-0 rounded-xl object-cover`}
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
            {item.variantLabel ? (
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-soft">
                <span className="h-2.5 w-2.5 rounded-full border border-line" style={{ background: item.variantHex }} />
                {item.variantLabel}
              </p>
            ) : null}
            {item.recipientName ? (
              <p className="mt-0.5 truncate text-xs text-ink-faint">For {item.recipientName}</p>
            ) : null}
          </div>
          <p className="shrink-0 text-sm font-semibold text-ink">{formatPrice(item.price * item.quantity)}</p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center rounded-full border border-line">
            <button
              type="button"
              disabled={Boolean(busy)}
              onClick={() => run('dec', () => updateQuantity(item.lineId, item.quantity - 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:text-ink disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="flex w-7 justify-center text-sm font-medium text-ink">
              {busy === 'dec' || busy === 'inc' ? <Spinner className="h-3.5 w-3.5" /> : item.quantity}
            </span>
            <button
              type="button"
              disabled={Boolean(busy)}
              onClick={() => run('inc', () => updateQuantity(item.lineId, item.quantity + 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition hover:text-ink disabled:opacity-40"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            disabled={Boolean(busy)}
            onClick={() => run('remove', () => removeFromCart(item.lineId))}
            className="inline-flex items-center gap-1 text-xs text-ink-faint transition hover:text-danger"
            aria-label={`Remove ${item.name}`}
          >
            {busy === 'remove' ? <Spinner className="h-3.5 w-3.5" /> : <Trash2 className="h-3.5 w-3.5" />}
            Remove
          </button>
        </div>
      </div>
    </motion.li>
  )
}
