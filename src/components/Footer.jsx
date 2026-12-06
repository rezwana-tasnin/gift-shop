import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../data/products'
import { wait } from '../utils/wait'
import Logo from './Logo'
import Spinner from './ui/Spinner'
import { useToast } from './ui/Toast'
import Reveal from './ui/Reveal'

const columns = [
  {
    title: 'Shop',
    links: [{ to: '/shop', label: 'All gifts' }, ...CATEGORIES.map((c) => ({ to: `/shop?category=${c.id}`, label: c.label }))],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'Our story' },
      { to: '/contact', label: 'Contact' },
      { to: '/account', label: 'My account' },
      { to: '/wishlist', label: 'Wishlist' },
    ],
  },
  {
    title: 'Help',
    links: [
      { to: '/faq', label: 'FAQ' },
      { to: '/shipping', label: 'Shipping & returns' },
      { to: '/track-order', label: 'Track an order' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/privacy', label: 'Privacy policy' },
      { to: '/terms', label: 'Terms & conditions' },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const subscribe = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) {
      toast('Please enter a valid email', { type: 'error' })
      return
    }
    setLoading(true)
    await wait(1000)
    setLoading(false)
    setEmail('')
    toast('You’re on the list', { description: 'Expect a little something in your inbox soon.' })
  }

  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-page py-16">
        <Reveal className="grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="max-w-md font-display text-4xl leading-tight text-ink sm:text-5xl">
              Letters from the studio, <em className="text-accent">once a month.</em>
            </h2>
            <p className="mt-3 max-w-md text-sm text-ink-soft">
              New keepsakes, gifting ideas for every occasion and early access to seasonal drops.
            </p>
          </div>
          <form onSubmit={subscribe} className="flex w-full items-center gap-2 rounded-full border border-line bg-canvas p-1.5 focus-within:border-ink">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-ink-faint"
            />
            <button
              type="submit"
              disabled={loading}
              className="pressable inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-canvas hover:bg-accent hover:text-on-accent disabled:opacity-70"
            >
              {loading ? <Spinner /> : null}
              {loading ? 'Subscribing' : 'Subscribe'}
              {!loading ? <ArrowRight className="h-4 w-4" /> : null}
            </button>
          </form>
        </Reveal>

        <div className="grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              Personalized celebration gifts, thoughtfully made in Dhaka and delivered across Bangladesh.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="eyebrow mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="link-underline text-sm text-ink-soft transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gift Shop · Crafted by Rezwana Tasnin Mastura</p>
          <p>Cash on delivery · bKash · Nagad · Cards</p>
        </div>
      </div>
    </footer>
  )
}
