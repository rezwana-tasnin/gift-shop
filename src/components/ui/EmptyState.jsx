import { motion } from 'framer-motion'
import Button from './Button'

export default function EmptyState({ icon: Icon, title, description, actionLabel, actionTo, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex max-w-sm flex-col items-center py-16 text-center"
    >
      {Icon ? (
        <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-subtle text-ink-soft">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </span>
      ) : null}
      <h2 className="font-display text-3xl text-ink">{title}</h2>
      {description ? <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p> : null}
      {actionLabel ? (
        <Button to={actionTo} onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      ) : null}
    </motion.div>
  )
}
