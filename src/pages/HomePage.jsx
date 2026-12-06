import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Gift, PenLine, Truck } from 'lucide-react'
import HomeHero from '../components/HomeHero'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { ProductGridSkeleton } from '../components/ui/Skeleton'
import PageMeta from '../components/ui/PageMeta'
import { CATEGORIES, products } from '../data/products'
import { useFakeLoading } from '../hooks/useFakeLoading'

const featured = ['memory-box', 'birthday-bloom-box', 'countdown-candle', 'leather-journal']
  .map((id) => products.find((p) => p.id === id))
  .filter(Boolean)

const steps = [
  { icon: Gift, title: 'Choose a keepsake', text: 'Browse gifts curated for every kind of celebration.' },
  { icon: PenLine, title: 'Make it theirs', text: 'Add a name, a wish and the colour that suits them.' },
  { icon: Truck, title: 'We wrap & deliver', text: 'Hand-finished in Dhaka and delivered in 2–4 days.' },
]

function SectionHeader({ eyebrow, title, action }) {
  return (
    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</h2>
      </div>
      {action}
    </Reveal>
  )
}

export default function HomePage() {
  const loading = useFakeLoading([], 700)

  return (
    <>
      <PageMeta />
      <HomeHero />

      <section id="occasions" className="container-page scroll-mt-20 pt-24 sm:pt-32">
        <SectionHeader
          eyebrow="Shop by occasion"
          title={
            <>
              A gift for <em>every</em> chapter
            </>
          }
          action={
            <Link to="/shop" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="link-underline">View all gifts</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/shop?category=${c.id}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-subtle sm:aspect-[5/4]"
              >
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
                  <div>
                    <h3 className="font-display text-2xl text-white sm:text-3xl">{c.label}</h3>
                    <p className="mt-1 hidden max-w-xs text-sm text-white/75 sm:block">{c.blurb}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 translate-x-2 items-center justify-center rounded-full bg-white/90 text-[#1c1a17] opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-page pt-24 sm:pt-32">
        <SectionHeader
          eyebrow="Most loved"
          title="Featured keepsakes"
          action={
            <Button to="/shop" variant="secondary" size="sm">
              Shop all
            </Button>
          }
        />
        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </section>

      <section className="container-page pt-24 sm:pt-32">
        <div className="overflow-hidden rounded-[2rem] bg-surface ring-1 ring-line">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-14">
              <Reveal>
                <p className="eyebrow">How it works</p>
                <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
                  Personal, without <em>the</em> effort.
                </h2>
              </Reveal>
              <ol className="mt-10 space-y-8">
                {steps.map(({ icon: Icon, title, text }, i) => (
                  <Reveal key={title} delay={i * 0.1} as="li" className="flex gap-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-ink-faint">0{i + 1}</p>
                      <h3 className="text-lg font-semibold text-ink">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
                    </div>
                  </Reveal>
                ))}
              </ol>
              <Reveal delay={0.3}>
                <Button to="/about" variant="secondary" className="mt-10">
                  Meet the studio
                </Button>
              </Reveal>
            </div>
            <div className="relative min-h-80 overflow-hidden">
              <motion.img
                src="/images/about-studio.jpg"
                alt="The Gift Shop studio workbench with ribbons and wrapped gifts"
                loading="lazy"
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
