'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { MemoryPhoto } from '@/src/data/birthdayContent'
import { MediaFrame } from './media-frame'

type MemoryLightboxProps = {
  photos: MemoryPhoto[]
  index: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

export function MemoryLightbox({ photos, index, onClose, onNavigate }: MemoryLightboxProps) {
  const open = index !== null
  const photo = index !== null ? photos[index] : null

  useEffect(() => {
    if (!open) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && index !== null) onNavigate((index + 1) % photos.length)
      if (e.key === 'ArrowLeft' && index !== null) onNavigate((index - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, index, photos.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {open && photo && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-deep/90 px-4 py-10 backdrop-blur-md"
          onClick={onClose}
          onPointerDown={(e) => {
            const startX = e.clientX
            const handleUp = (upEvent: PointerEvent) => {
              const delta = upEvent.clientX - startX
              if (delta > 60) onNavigate((index - 1 + photos.length) % photos.length)
              if (delta < -60) onNavigate((index + 1) % photos.length)
              window.removeEventListener('pointerup', handleUp)
            }
            window.addEventListener('pointerup', handleUp)
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 z-[70] flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            >
            <X className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((index - 1 + photos.length) % photos.length)
            }}
            aria-label="Previous memory"
            className="absolute left-32 top-1/2 z-[70] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 sm:left-36"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((index + 1) % photos.length)
            }}
            aria-label="Next memory"
            className="absolute right-32 top-1/2 z-[70] flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 sm:right-36"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-md flex-col gap-5"
          >
          <MediaFrame
              src={photo.image}
              video={photo.video}
              alt={photo.caption}
              aspect={photo.video ? 'aspect-video' : 'aspect-[4/5]'}
              showVideo={Boolean(photo.video)}
              className="w-full shadow-2xl"
          />
            <div className="text-center">
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold/70">
                {photo.date}
              </span>
              <h3 className="mt-2 font-serif text-2xl italic text-cream">{photo.caption}</h3>
              <p className="mt-3 text-pretty font-sans text-sm leading-relaxed text-cream/65">
                {photo.memory}
              </p>
              {photo.hiddenMessage && (
                <p className="mt-3 font-handwritten text-lg text-rose/80">{photo.hiddenMessage}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
