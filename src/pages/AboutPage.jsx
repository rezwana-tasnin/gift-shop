import { motion } from 'framer-motion'
import { Heart, Leaf, PenLine } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import PageMeta from '../components/ui/PageMeta'

const values = [
  { icon: PenLine, title: 'Personal by default', text: 'Every keepsake is made to carry a name, a date or a few honest words.' },
  { icon: Leaf, title: 'Made to last', text: 'Linen, oak, brass and soy — materials chosen to age beautifully, not end up in a drawer.' },
  { icon: Heart, title: 'Wrapped with care', text: 'Each order is finished by hand in our Dhaka studio, ribbon and all.' },
]

const stats = [
  ['12k+', 'gifts delivered'],
  ['64', 'districts reached'],
  ['4.9', 'average rating'],
]

export default function AboutPage() {
  return (
    <div>
      <PageMeta title="Our story" />
      <section className="grid items-end gap-10 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="eyebrow">Our story</p>
          <h1 className="mt-3 font-display text-5xl leading-[1.02] text-ink sm:text-7xl">
            Small studio. <em className="text-accent">Big</em> feelings.
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="max-w-md text-lg leading-relaxed text-ink-soft"
        >
          Gift Shop began in a small Dhaka apartment — a handful of keepsake boxes made for friends’
          birthdays. Today we are a small team making personal gifts for every kind of celebration.
        </motion.p>
      </section>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 overflow-hidden rounded-[2rem]"
      >
        <img src="/images/about-studio.jpg" alt="Our studio workbench" className="aspect-[16/8] w-full object-cover" />
      </motion.div>

      <section className="grid gap-6 py-20 sm:grid-cols-3">
        {stats.map(([n, label], i) => (
          <Reveal key={label} delay={i * 0.08} className="border-t border-line pt-6">
            <p className="font-display text-6xl text-ink">{n}</p>
            <p className="mt-1 text-sm text-ink-soft">{label}</p>
          </Reveal>
        ))}
      </section>

      <section className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="eyebrow">What we believe</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
            A gift should feel like it was made for exactly one person.
          </h2>
        </Reveal>
        <div className="space-y-8">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="flex gap-5 border-b border-line pb-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1 leading-relaxed text-ink-soft">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal className="mt-24 rounded-[2rem] bg-ink px-8 py-16 text-center sm:px-16">
        <h2 className="font-display text-4xl text-canvas sm:text-5xl">Find something worth keeping.</h2>
        <p className="mx-auto mt-3 max-w-md text-canvas/70">Browse the studio and make it personal in a few clicks.</p>
        <Button to="/shop" variant="inverse" size="lg" className="mt-8">
          Shop the collection
        </Button>
      </Reveal>
    </div>
  )
}
