import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, LogOut, MapPin, Package } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useOrders } from '../context/OrdersContext'
import { OrdersList } from './OrdersPage'
import Button from '../components/ui/Button'
import PageMeta from '../components/ui/PageMeta'
import Reveal from '../components/ui/Reveal'
import { useToast } from '../components/ui/Toast'

export default function AccountPage() {
  const { user, logout, updateProfile } = useAuth()
  const { count } = useWishlist()
  const { orders } = useOrders()
  const navigate = useNavigate()
  const toast = useToast()
  const [name, setName] = useState(user?.name ?? '')
  const [saving, setSaving] = useState(false)

  if (!user) return null

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    await updateProfile({ name: name.trim() || user.name })
    setSaving(false)
    toast('Profile updated')
  }

  const myOrders = orders.filter((o) => !o.userEmail || o.userEmail === user.email)

  return (
    <div>
      <PageMeta title="My account" />
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="mt-3 font-display text-5xl text-ink sm:text-6xl">Hello, {user.name.split(' ')[0]}</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Member since {new Date(user.joined).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            logout()
            toast('Signed out', { type: 'info' })
            navigate('/')
          }}
        >
          <LogOut className="h-4 w-4" /> Sign out
        </Button>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { to: '/orders', icon: Package, label: 'Orders', value: myOrders.length },
          { to: '/wishlist', icon: Heart, label: 'Wishlist', value: count },
          { to: '/track-order', icon: MapPin, label: 'Track order', value: '→' },
        ].map(({ to, icon: Icon, label, value }, i) => (
          <Reveal key={to} delay={i * 0.06}>
            <Link
              to={to}
              className="group flex items-center justify-between rounded-3xl border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-ink"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-semibold text-ink">{label}</span>
              </span>
              <span className="font-display text-3xl text-ink">{value}</span>
            </Link>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <Reveal>
          <h2 className="font-display text-3xl text-ink">Profile</h2>
          <form onSubmit={save} className="mt-6 space-y-4 rounded-3xl border border-line bg-surface p-6">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-soft">Name</span>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-soft">Email</span>
              <input className="input opacity-70" value={user.email} disabled />
            </label>
            <Button type="submit" loading={saving} loadingText="Saving…">
              Save changes
            </Button>
          </form>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl text-ink">Recent orders</h2>
            <Link to="/orders" className="link-underline text-sm font-semibold text-ink-soft hover:text-ink">
              View all
            </Link>
          </div>
          <div className="mt-6">
            <OrdersList limit={3} />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
