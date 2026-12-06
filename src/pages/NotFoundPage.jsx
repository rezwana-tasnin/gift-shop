import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import PageMeta from '../components/ui/PageMeta'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <PageMeta title="Page not found" />
      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-[clamp(7rem,22vw,14rem)] leading-none text-ink"
      >
        4<em className="text-accent">0</em>4
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
        <h1 className="font-display text-3xl text-ink sm:text-4xl">This shelf is empty.</h1>
        <p className="mx-auto mt-3 max-w-sm text-ink-soft">
          The page you’re looking for has moved or never existed. Let’s get you somewhere lovely.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">Back home</Button>
          <Button to="/shop" variant="secondary">
            Shop gifts
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
