import { motion } from 'framer-motion'
import PageMeta from './ui/PageMeta'

export default function ContentPage({ eyebrow, title, intro, updated, children, wide = false }) {
  return (
    <article className={`mx-auto ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}>
      <PageMeta title={typeof title === 'string' ? title : eyebrow} />
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-line pb-10"
      >
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 font-display text-5xl leading-[1.02] text-ink sm:text-7xl">{title}</h1>
        {intro ? <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{intro}</p> : null}
        {updated ? <p className="mt-4 text-xs text-ink-faint">Last updated {updated}</p> : null}
      </motion.header>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="prose-page pt-4"
      >
        {children}
      </motion.div>
    </article>
  )
}
