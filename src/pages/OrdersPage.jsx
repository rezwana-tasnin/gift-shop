import { Link } from 'react-router-dom'
import { ChevronRight, Package } from 'lucide-react'
import { useOrders, ORDER_STEPS, orderStepIndex } from '../context/OrdersContext'
import { useAuth } from '../context/AuthContext'
import EmptyState from '../components/ui/EmptyState'
import PageMeta from '../components/ui/PageMeta'
import Reveal from '../components/ui/Reveal'
import { Skeleton } from '../components/ui/Skeleton'
import { useFakeLoading } from '../hooks/useFakeLoading'
import { formatPrice } from '../utils/formatPrice'

export function OrdersList({ limit }) {
  const { orders } = useOrders()
  const { user } = useAuth()
  const loading = useFakeLoading([], 600)
  const mine = orders.filter((o) => !o.userEmail || o.userEmail === user?.email)
  const list = limit ? mine.slice(0, limit) : mine

  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1].map((i) => (
          <Skeleton key={i} className="h-24 w-full rounded-3xl" />
        ))}
      </div>
    )
  }

  if (!list.length) {
    return (
      <EmptyState
        icon={Package}
        title="No orders yet"
        description="When you place an order, it will appear here."
        actionLabel="Start shopping"
        actionTo="/shop"
      />
    )
  }

  return (
    <ul className="space-y-3">
      {list.map((order, i) => {
        const status = ORDER_STEPS[orderStepIndex(order)]
        return (
          <Reveal key={order.id} as="li" delay={i * 0.05}>
            <Link
              to={`/order/${order.id}`}
              className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-4 transition hover:border-ink sm:p-5"
            >
              <div className="flex -space-x-3">
                {order.items.slice(0, 3).map((item) => (
                  <img
                    key={item.lineId}
                    src={item.image}
                    alt=""
                    className="h-14 w-12 rounded-xl object-cover ring-2 ring-surface"
                  />
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{order.id}</p>
                <p className="text-xs text-ink-soft">
                  {new Date(order.placedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}{' '}
                  · {order.items.reduce((n, it) => n + it.quantity, 0)} items
                </p>
              </div>
              <span className="hidden rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent sm:inline">
                {status}
              </span>
              <span className="text-sm font-semibold text-ink">{formatPrice(order.total)}</span>
              <ChevronRight className="h-4 w-4 text-ink-faint transition group-hover:translate-x-1 group-hover:text-ink" />
            </Link>
          </Reveal>
        )
      })}
    </ul>
  )
}

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageMeta title="My orders" />
      <p className="eyebrow">Account</p>
      <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">My orders</h1>
      <div className="mt-10">
        <OrdersList />
      </div>
    </div>
  )
}
