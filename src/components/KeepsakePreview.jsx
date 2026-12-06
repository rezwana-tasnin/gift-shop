import { AnimatePresence, motion } from 'framer-motion'

/** Live preview — updates as name / wish / variant change. */
export default function KeepsakePreview({
  previewType,
  recipientName = '',
  customWish = '',
  tint = '#B5643C',
}) {
  if (!previewType) return null

  const name = recipientName.trim() || 'Amina'
  const wish = customWish.trim() || 'Your message appears here…'

  const Preview = previews[previewType]
  if (!Preview) return null

  return (
    <div className="rounded-3xl border border-line bg-subtle/60 p-5 sm:p-6">
      <p className="eyebrow mb-4">Live preview</p>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${name}-${wish}-${tint}`}
          initial={{ opacity: 0.4, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.4 }}
          transition={{ duration: 0.25 }}
        >
          <Preview name={name} wish={wish} tint={tint} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const previews = {
  polaroid: ({ name, wish, tint }) => (
    <div className="mx-auto max-w-[220px] space-y-2 bg-[#fbfaf7] p-3 text-[#1c1a17] shadow-md">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="aspect-[4/3]"
          style={{ background: `linear-gradient(135deg, ${tint}${['44', '66', '88'][i]}, #ede7df)` }}
        />
      ))}
      <p className="pt-1 text-center font-display text-lg">{name}</p>
      <p className="pb-1 text-center text-xs text-[#57524b]">{wish}</p>
    </div>
  ),
  plaque: ({ name, wish, tint }) => (
    <div className="mx-auto max-w-xs">
      <div className="rounded-xl border border-white/40 bg-white/30 p-5 shadow-lg backdrop-blur dark:bg-white/5">
        <div className="aspect-square rounded-lg" style={{ background: `linear-gradient(135deg, ${tint}, #ede7df)` }} />
        <p className="mt-4 font-display text-xl text-ink">{name}</p>
        <p className="mt-1 text-xs text-ink-soft">{wish}</p>
        <div className="mt-4 h-1 rounded-full bg-line">
          <div className="h-1 w-2/5 rounded-full" style={{ background: tint }} />
        </div>
      </div>
      <div className="mx-auto h-3 w-4/5 rounded-b-md" style={{ background: tint }} />
    </div>
  ),
  scroll: ({ name, wish, tint }) => (
    <div className="mx-auto max-w-sm">
      <div className="h-3 rounded-full bg-[#d9cdba]" />
      <div className="mx-2 bg-[#f6f0e4] px-6 py-7 text-center text-[#1c1a17]">
        <p className="font-display text-2xl italic">For {name}</p>
        <p className="mt-3 text-sm text-[#57524b]">{wish}</p>
        <div className="mx-auto mt-4 h-1 w-12 rounded-full" style={{ background: tint }} />
      </div>
      <div className="h-3 rounded-full bg-[#d9cdba]" />
    </div>
  ),
  candle: ({ name, wish, tint }) => (
    <div className="mx-auto flex max-w-[200px] flex-col items-center">
      <motion.div
        animate={{ scaleY: [1, 1.15, 1], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="h-4 w-2 rounded-full bg-amber-400"
      />
      <div className="w-28 rounded-b-xl rounded-t-md px-3 pb-6 pt-10" style={{ background: `${tint}cc` }}>
        <div className="rounded bg-[#f6f0e4] px-2 py-3 text-center text-[#1c1a17]">
          <p className="font-display text-base">{name}</p>
          <p className="mt-1 text-[10px] text-[#57524b]">{wish}</p>
        </div>
      </div>
    </div>
  ),
  'wax-seal': ({ name, wish, tint }) => (
    <div className="mx-auto max-w-sm space-y-3 rounded-xl bg-[#f6f0e4] p-5 text-[#1c1a17] shadow-sm">
      <p className="font-display text-xl">Dear {name},</p>
      <p className="text-sm text-[#57524b]">{wish}</p>
      <div className="flex justify-end">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-full font-display text-xl text-white/90 shadow-inner"
          style={{ background: tint }}
        >
          {name[0]}
        </div>
      </div>
    </div>
  ),
  'memory-box': ({ name, wish, tint }) => (
    <div className="mx-auto max-w-sm overflow-hidden rounded-xl bg-[#ede7df] text-[#1c1a17] shadow-sm">
      <div className="flex items-center justify-between px-5 py-4" style={{ background: tint }}>
        <p className="font-display text-xl text-white">{name}</p>
        <span className="h-6 w-6 rounded-full border-2 border-white/70" />
      </div>
      <div className="p-5">
        <p className="rounded-lg bg-[#fbfaf7] px-3 py-2.5 text-sm text-[#57524b]">{wish}</p>
      </div>
    </div>
  ),
}
