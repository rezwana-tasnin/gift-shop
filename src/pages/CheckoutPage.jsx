import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Banknote, CreditCard, Lock, ShoppingBag, Smartphone } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useOrders } from '../context/OrdersContext'
import { useAuth } from '../context/AuthContext'
import { CartLine, FREE_SHIPPING_AT } from '../components/CartDrawer'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageMeta from '../components/ui/PageMeta'
import Breadcrumbs from '../components/ui/Breadcrumbs'
import { useToast } from '../components/ui/Toast'
import { RIBBON_COLORS } from '../data/products'
import { formatPrice } from '../utils/formatPrice'

const DELIVERY = { dhaka: { label: 'Inside Dhaka', fee: 80 }, outside: { label: 'Outside Dhaka', fee: 150 } }

const PAYMENTS = [
  { id: 'cod', label: 'Cash on delivery', icon: Banknote },
  { id: 'bkash', label: 'bKash / Nagad', icon: Smartphone },
  { id: 'card', label: 'Card', icon: CreditCard },
]

export default function CheckoutPage() {
  const { items, totalPrice, ribbonColor, setRibbonColor, giftNote, setGiftNote, clearCart } = useCart()
  const { placeOrder } = useOrders()
  const { user } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    city: '',
    zone: 'dhaka',
    payment: 'cod',
    giftWrap: true,
  })
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)

  const activeRibbon = RIBBON_COLORS.find((r) => r.id === ribbonColor) ?? RIBBON_COLORS[0]
  const deliveryFee = totalPrice >= FREE_SHIPPING_AT ? 0 : DELIVERY[form.zone].fee
  const wrapFee = form.giftWrap ? 120 : 0
  const grandTotal = totalPrice + deliveryFee + wrapFee

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g, ''))) next.phone = 'Enter a valid BD phone number'
    if (form.address.trim().length < 8) next.address = 'Please enter a full address'
    if (!form.city.trim()) next.city = 'Enter your city'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) {
      toast('Please check the highlighted fields', { type: 'error' })
      return
    }
    setPlacing(true)
    const order = await placeOrder({
      customer: { name: form.name, email: form.email, phone: form.phone },
      shipping: { address: form.address, city: form.city, zone: DELIVERY[form.zone].label },
      payment: PAYMENTS.find((p) => p.id === form.payment).label,
      items,
      ribbon: activeRibbon,
      giftNote,
      giftWrap: form.giftWrap,
      subtotal: totalPrice,
      deliveryFee,
      wrapFee,
      total: grandTotal,
      userEmail: user?.email ?? null,
    })
    clearCart()
    toast('Order placed', { description: `Order ${order.id} is confirmed.` })
    navigate(`/order/${order.id}`, { replace: true })
  }

  if (items.length === 0 && !placing) {
    return (
      <>
        <PageMeta title="Checkout" />
        <EmptyState
          icon={ShoppingBag}
          title="Your bag is empty"
          description="Add a keepsake or two and come back to check out."
          actionLabel="Browse gifts"
          actionTo="/shop"
        />
      </>
    )
  }

  return (
    <div>
      <PageMeta title="Checkout" />
      <Breadcrumbs items={[{ to: '/', label: 'Home' }, { to: '/shop', label: 'Shop' }, { label: 'Checkout' }]} />
      <h1 className="mt-6 font-display text-5xl text-ink sm:text-6xl">Checkout</h1>

      <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div className="space-y-10">
          <Section step="1" title="Contact">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.name}>
                <input className="input" value={form.name} onChange={set('name')} autoComplete="name" />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input className="input" value={form.phone} onChange={set('phone')} placeholder="01XXXXXXXXX" autoComplete="tel" />
              </Field>
              <Field label="Email" error={errors.email} className="sm:col-span-2">
                <input className="input" type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </Field>
            </div>
          </Section>

          <Section step="2" title="Delivery">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Street address" error={errors.address} className="sm:col-span-2">
                <input className="input" value={form.address} onChange={set('address')} autoComplete="street-address" />
              </Field>
              <Field label="City" error={errors.city}>
                <input className="input" value={form.city} onChange={set('city')} autoComplete="address-level2" />
              </Field>
              <Field label="Delivery zone" group>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(DELIVERY).map(([id, d]) => (
                    <Choice key={id} active={form.zone === id} onClick={() => setForm((f) => ({ ...f, zone: id }))}>
                      <span className="text-xs font-semibold">{d.label}</span>
                      <span className="text-[0.7rem] text-ink-faint">{formatPrice(d.fee)}</span>
                    </Choice>
                  ))}
                </div>
              </Field>
            </div>
          </Section>

          <Section step="3" title="Gift finishing">
            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-line p-4">
              <span>
                <span className="block text-sm font-semibold text-ink">Signature gift wrap</span>
                <span className="text-xs text-ink-soft">Linen wrap, ribbon and a sealed card · {formatPrice(120)}</span>
              </span>
              <input type="checkbox" checked={form.giftWrap} onChange={set('giftWrap')} className="h-5 w-5 accent-[var(--accent)]" />
            </label>
            <AnimatePresence initial={false}>
              {form.giftWrap ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 pt-4">
                    <div>
                      <p className="mb-2 text-sm text-ink-soft">
                        Ribbon colour — <span className="font-semibold text-ink">{activeRibbon.label}</span>
                      </p>
                      <div className="flex gap-3">
                        {RIBBON_COLORS.map((r) => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => setRibbonColor(r.id)}
                            aria-label={r.label}
                            aria-pressed={ribbonColor === r.id}
                            className={`pressable h-9 w-9 rounded-full ring-offset-2 ring-offset-canvas ${
                              ribbonColor === r.id ? 'ring-2 ring-ink' : 'ring-1 ring-line'
                            }`}
                            style={{ background: r.hex }}
                          />
                        ))}
                      </div>
                    </div>
                    <textarea
                      rows={3}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Write a note for the card (optional)"
                      aria-label="Gift note"
                      className="input resize-none"
                    />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </Section>

          <Section step="4" title="Payment">
            <div className="grid gap-2 sm:grid-cols-3">
              {PAYMENTS.map(({ id, label, icon: Icon }) => (
                <Choice key={id} active={form.payment === id} onClick={() => setForm((f) => ({ ...f, payment: id }))}>
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                  <span className="text-xs font-semibold">{label}</span>
                </Choice>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-2 text-xs text-ink-faint">
              <Lock className="h-3.5 w-3.5" /> This is a demo store — no real payment is taken.
            </p>
          </Section>
        </div>

        <aside className="h-fit space-y-6 rounded-[2rem] border border-line bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 className="font-display text-3xl text-ink">Order summary</h2>
          <ul className="space-y-5">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <CartLine key={item.lineId} item={item} compact />
              ))}
            </AnimatePresence>
          </ul>
          <dl className="space-y-2.5 border-t border-line pt-5 text-sm">
            <Row label="Subtotal" value={formatPrice(totalPrice)} />
            <Row label="Delivery" value={deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)} />
            {form.giftWrap ? <Row label="Gift wrap" value={formatPrice(wrapFee)} /> : null}
            <div className="flex items-center justify-between border-t border-line pt-4">
              <dt className="font-semibold text-ink">Total</dt>
              <motion.dd key={grandTotal} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} className="text-xl font-semibold text-ink">
                {formatPrice(grandTotal)}
              </motion.dd>
            </div>
          </dl>
          <Button type="submit" size="lg" className="w-full" loading={placing} loadingText="Placing your order…">
            Place order · {formatPrice(grandTotal)}
          </Button>
          <p className="text-center text-[0.7rem] text-ink-faint">
            By placing your order you agree to our terms & privacy policy.
          </p>
        </aside>
      </form>
    </div>
  )
}

function Section({ step, title, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Number(step) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="mb-5 flex items-center gap-3 text-lg font-semibold text-ink">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs text-canvas">{step}</span>
        {title}
      </h2>
      {children}
    </motion.section>
  )
}

function Field({ label, error, className = '', group = false, children }) {
  const Wrapper = group ? 'div' : 'label'
  return (
    <Wrapper className={`block ${className}`} role={group ? 'group' : undefined} aria-label={group ? label : undefined}>
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">{label}</span>
      {children}
      <AnimatePresence>
        {error ? (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 block text-xs text-danger"
          >
            {error}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </Wrapper>
  )
}

function Choice({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`pressable flex flex-col items-center justify-center gap-1 rounded-2xl border px-3 py-3 text-ink transition ${
        active ? 'border-ink bg-subtle' : 'border-line hover:border-ink-faint'
      }`}
    >
      {children}
    </button>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="text-ink">{value}</dd>
    </div>
  )
}
