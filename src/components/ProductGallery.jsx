import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useOverlay } from '../hooks/useOverlay'

export default function ProductGallery({ images, name, badge }) {
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 })
  const [lightbox, setLightbox] = useState(false)
  const closeLightbox = useCallback(() => setLightbox(false), [])
  useOverlay(lightbox, closeLightbox)

  const step = (dir) => setActive((i) => (i + dir + images.length) % images.length)

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setZoom({
      on: true,
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div className="flex min-w-0 flex-col-reverse items-start gap-3 sm:flex-row lg:sticky lg:top-28">
      <div className="flex gap-3 sm:flex-col">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}`}
            aria-current={active === i ? 'true' : undefined}
            className={`relative h-24 w-20 overflow-hidden rounded-xl transition duration-300 ${
              active === i ? 'ring-2 ring-ink ring-offset-2 ring-offset-canvas' : 'opacity-60 hover:opacity-100'
            }`}
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div
        className="group relative aspect-[4/5] w-full min-w-0 flex-1 cursor-zoom-in overflow-hidden rounded-3xl bg-subtle"
        onMouseMove={onMove}
        onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
        onClick={() => setLightbox(true)}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={images[active]}
            src={images[active]}
            alt={`${name} — view ${active + 1}`}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: zoom.on ? 1.8 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: zoom.on ? 0.25 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${zoom.x}% ${zoom.y}%` }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-ink backdrop-blur">
            {badge}
          </span>
        ) : null}

        <span className="pointer-events-none absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink opacity-0 backdrop-blur transition group-hover:opacity-100">
          <Expand className="h-4 w-4" />
        </span>

        <div className="absolute inset-x-4 bottom-4 flex justify-between opacity-0 transition group-hover:opacity-100">
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                step(dir)
              }}
              aria-label={dir < 0 ? 'Previous image' : 'Next image'}
              className="pressable flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink backdrop-blur"
            >
              {dir < 0 ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${name} images`}
          >
            <motion.img
              key={images[active]}
              src={images[active]}
              alt={name}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[88vh] max-w-full rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  step(dir)
                }}
                aria-label={dir < 0 ? 'Previous image' : 'Next image'}
                className={`absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 ${
                  dir < 0 ? 'left-5' : 'right-5'
                }`}
              >
                {dir < 0 ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
