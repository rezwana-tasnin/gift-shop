import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useOrders } from '../context/OrdersContext'
import OrderProgress from '../components/OrderProgress'
import Button from '../components/ui/Button'
import PageMeta from '../components/ui/PageMeta'
import { formatPrice } from '../utils/formatPrice'
import { wait } from '../utils/wait'

export default function TrackOrderPage() {
  const [params] = useSearchParams()
  const { getOrder } = useOrders()
  const [orderId, setOrderId] = useState(params.get('id') ?? '')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    if (!orderId.trim()) return
    setLoading(true)
    setResult(null)
    await wait(1100)
    setResult(getOrder(orderId) ?? 'missing')
    setLoading(false)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageMeta title="Track your order" />
      <div className="text-center">
        <p className="eyebrow">Help</p>
        <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Track your order</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          Enter the order number from your confirmation email — it looks like <span className="font-semibold text-ink">GS-XXXXXX</span>.
        </p>
      </div>

      <form onSubmit={submit} className="mt-10 flex flex-col gap-3 sm:flex-row">
        <input
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Order number"
          aria-label="Order number"
          className="input h-13 flex-1 rounded-full px-5 uppercase"
        />
        <Button type="submit" size="lg" loading={loading} loadingText="Searching…">
          Track order
        </Button>
      </form>

      <AnimatePresence mode="wait">
        {result === 'missing' ? (
          <motion.p
            key="missing"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 rounded-2xl bg-subtle p-5 text-center text-sm text-ink-soft"
          >
            We couldn’t find that order. Double-check the number or{' '}
            <Link to="/contact" className="font-semibold text-accent underline underline-offset-2">
              contact us
            </Link>
            .
          </motion.p>
        ) : result ? (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-10 space-y-6 rounded-[2rem] border border-line bg-surface p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-3xl text-ink">{result.id}</p>
              <p className="text-sm text-ink-soft">
                {result.items.length} items · {formatPrice(result.total)}
              </p>
            </div>
            <OrderProgress order={result} />
            <Button to={`/order/${result.id}`} variant="secondary" className="w-full">
              View order details
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
