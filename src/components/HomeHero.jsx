import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Button from './ui/Button'

const ease = [0.22, 1, 0.36, 1]

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease },
})

export default function HomeHero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-subtle">
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <motion.img
          src="/images/hero.jpg"
          alt="Linen gift boxes with clay ribbon, dried flowers and an amber candle"
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease }}
          className="h-full w-full object-cover object-[70%_center]"
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgb(var(--scrim) / 0.92) 0%, rgb(var(--scrim) / 0.7) 38%, rgb(var(--scrim) / 0.05) 72%), linear-gradient(180deg, rgb(var(--scrim) / 0.75) 0%, transparent 18%), linear-gradient(0deg, rgb(var(--scrim) / 0.5) 0%, transparent 30%)',
        }}
      />

      <div
        className="absolute inset-0 lg:hidden"
        style={{ background: 'linear-gradient(0deg, rgb(var(--scrim) / 0.85) 0%, rgb(var(--scrim) / 0.55) 60%, rgb(var(--scrim) / 0.35) 100%)' }}
      />

      <motion.div style={{ y: contentY, opacity: fade }} className="relative flex h-full items-center">
        <div className="container-page">
          <div className="max-w-xl">
            <motion.p {...rise(0.3)} className="eyebrow">
              Personalized gift studio · Dhaka
            </motion.p>
            <h1 className="mt-5 font-display text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.92] tracking-tight text-ink">
              <motion.span {...rise(0.45)} className="block">
                Gift
              </motion.span>
              <motion.span {...rise(0.6)} className="block italic text-accent">
                Shop
              </motion.span>
            </h1>
            <motion.p {...rise(0.8)} className="mt-6 font-display text-2xl text-ink sm:text-3xl">
              Gifts made to be kept.
            </motion.p>
            <motion.p {...rise(0.9)} className="mt-3 max-w-md text-base leading-relaxed text-ink-soft">
              Thoughtful keepsakes, personalized by hand and wrapped like they matter — because they do.
            </motion.p>
            <motion.div {...rise(1.05)} className="mt-9 flex flex-wrap gap-3">
              <Button to="/shop" size="lg">
                Shop gifts
              </Button>
              <Button href="#occasions" size="lg" variant="secondary" className="bg-transparent backdrop-blur">
                Browse occasions
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#occasions"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-soft sm:flex"
        aria-label="Scroll to occasions"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em]">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  )
}
