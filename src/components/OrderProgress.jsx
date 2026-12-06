import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { ORDER_STEPS, orderStepIndex } from '../context/OrdersContext'

export default function OrderProgress({ order }) {
  const current = orderStepIndex(order)

  return (
    <ol className="grid grid-cols-4 gap-2">
      {ORDER_STEPS.map((step, i) => {
        const done = i <= current
        return (
          <li key={step} className="flex flex-col items-center text-center">
            <div className="relative flex w-full items-center">
              <div className={`h-0.5 flex-1 ${i === 0 ? 'opacity-0' : done ? 'bg-accent' : 'bg-line'}`} />
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.12 }}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  done ? 'bg-accent text-on-accent' : 'border border-line bg-surface text-ink-faint'
                }`}
              >
                {done ? <Check className="h-4 w-4" /> : i + 1}
              </motion.span>
              <div
                className={`h-0.5 flex-1 ${i === ORDER_STEPS.length - 1 ? 'opacity-0' : i < current ? 'bg-accent' : 'bg-line'}`}
              />
            </div>
            <span className={`mt-2 text-xs ${done ? 'font-semibold text-ink' : 'text-ink-faint'}`}>{step}</span>
          </li>
        )
      })}
    </ol>
  )
}
