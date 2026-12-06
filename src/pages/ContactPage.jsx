import { useState } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Button from '../components/ui/Button'
import PageMeta from '../components/ui/PageMeta'
import Reveal from '../components/ui/Reveal'
import { useToast } from '../components/ui/Toast'
import { wait } from '../utils/wait'

const details = [
  { icon: Mail, label: 'Email', value: 'hello@giftshop.demo' },
  { icon: Phone, label: 'Phone', value: '+880 1700-000000' },
  { icon: MapPin, label: 'Studio', value: 'House 12, Road 7, Dhanmondi, Dhaka' },
  { icon: Clock, label: 'Hours', value: 'Sat–Thu, 10am – 8pm' },
]

const empty = { name: '', email: '', topic: 'Order question', message: '' }

export default function ContactPage() {
  const [form, setForm] = useState(empty)
  const [loading, setLoading] = useState(false)
  const toast = useToast()

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !/^\S+@\S+\.\S+$/.test(form.email) || form.message.length < 10) {
      toast('Please complete the form', { type: 'error', description: 'Name, valid email and a short message.' })
      return
    }
    setLoading(true)
    await wait(1300)
    setLoading(false)
    setForm(empty)
    toast('Message sent', { description: 'We usually reply within a few hours.' })
  }

  return (
    <div>
      <PageMeta title="Contact" />
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 font-display text-5xl leading-[1.02] text-ink sm:text-7xl">Say hello.</h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
            Questions about an order, a custom request or a corporate gift? We’d love to hear from you.
          </p>
          <ul className="mt-10 space-y-6">
            {details.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-subtle text-ink-soft">
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="eyebrow block">{label}</span>
                  <span className="text-sm font-medium text-ink">{value}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="space-y-4 rounded-[2rem] border border-line bg-surface p-6 sm:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-soft">Name</span>
                <input className="input" value={form.name} onChange={set('name')} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-soft">Email</span>
                <input className="input" type="email" value={form.email} onChange={set('email')} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-soft">Topic</span>
              <select className="input" value={form.topic} onChange={set('topic')}>
                {['Order question', 'Custom request', 'Corporate gifting', 'Something else'].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-soft">Message</span>
              <textarea className="input resize-none" rows={6} value={form.message} onChange={set('message')} />
            </label>
            <Button type="submit" size="lg" className="w-full" loading={loading} loadingText="Sending…">
              Send message
            </Button>
          </form>
        </Reveal>
      </div>
    </div>
  )
}
