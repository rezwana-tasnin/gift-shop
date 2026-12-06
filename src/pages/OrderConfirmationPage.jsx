import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, PackageSearch } from 'lucide-react'
import { useOrders } from '../context/OrdersContext'
import OrderProgress from '../components/OrderProgress'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import PageMeta from '../components/ui/PageMeta'
import { formatPrice } from '../utils/formatPrice'

export default function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { getOrder } = useOrders()
  const order = getOrder(orderId)

  if (!order) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="Order not found"
        description="We couldn’t find that order on this device."
        actionLabel="Track an order"
        actionTo="/track-order"
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageMeta title={`Order ${order.id}`} />
      <div className="text-center">
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent text-on-accent"
        >
          <Check className="h-9 w-9" strokeWidth={2.5} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
          <p className="eyebrow mt-8">Order {order.id}</p>
          <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Thank you, {order.customer.name.split(' ')[0]}!</h1>
          <p className="mx-auto mt-4 max-w-md text-ink-soft">
            Your gifts are in good hands. A confirmation has been sent to{' '}
            <span className="font-semibold text-ink">{order.customer.email}</span>.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-12 space-y-8 rounded-[2rem] border border-line bg-surface p-6 sm:p-10"
      >
        <OrderProgress order={order} />

        <ul className="divide-y divide-line">
          {order.items.map((item) => (
            <li key={item.lineId} className="flex items-center gap-4 py-4">
              <img src={item.image} alt="" className="h-16 w-14 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{item.name}</p>
                <p className="text-xs text-ink-soft">
                  {item.variantLabel} · Qty {item.quantity}
                  {item.recipientName ? ` · For ${item.recipientName}` : ''}
                </p>
              </div>
              <p className="text-sm font-semibold text-ink">{formatPrice(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>

        <div className="grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3">
          <div>
            <p className="eyebrow mb-2">Deliver to</p>
            <p className="text-ink">{order.shipping.address}</p>
            <p className="text-ink-soft">
              {order.shipping.city} · {order.shipping.zone}
            </p>
          </div>
          <div>
            <p className="eyebrow mb-2">Payment</p>
            <p className="text-ink">{order.payment}</p>
            {order.giftWrap ? (
              <p className="flex items-center gap-1.5 text-ink-soft">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: order.ribbon.hex }} /> {order.ribbon.label} ribbon
              </p>
            ) : null}
          </div>
          <div className="sm:text-right">
            <p className="eyebrow mb-2">Total</p>
            <p className="font-display text-3xl text-ink">{formatPrice(order.total)}</p>
          </div>
        </div>
      </motion.div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button to="/shop">Continue shopping</Button>
        <Button to="/orders" variant="secondary">
          View my orders
        </Button>
      </div>
    </div>
  )
}
