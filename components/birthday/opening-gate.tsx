'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useRef } from 'react'
import { Sparkle } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'
import { StarfieldCanvas } from './starfield-canvas'

type OpeningGateProps = {
  open: boolean
  onEnter: () => void
}

export function OpeningGate({ open, onEnter }: OpeningGateProps) {
  const { opening } = birthdayContent
  const fadeRef = useRef(0)

  return (
    <AnimatePresence>
      {open && (
<motion.div
  className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight px-6"
  initial={{ opacity: 1 }}
  exit={{ opacity: 0, filter: 'blur(12px)' }}
  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
>
  {/* Background stars — visual only, never receives clicks */}
  <div className="pointer-events-none absolute inset-0 z-0">
    <StarfieldCanvas
      fadeRef={fadeRef}
      reducedMotion={false}
    />
  </div>

  <motion.p
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.4 }}
    className="relative z-10 max-w-sm text-balance text-center font-serif text-2xl italic text-cream/90 sm:text-3xl"
  >
    {opening.line1}
  </motion.p>

  <motion.p
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 1.2 }}
    className="relative z-10 mt-4 font-serif text-lg italic text-cream/60 sm:text-xl"
  >
    {opening.line2}
  </motion.p>

  <motion.button
    type="button"
    onClick={onEnter}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 2 }}
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.97 }}
    className="group relative z-10 mt-14 flex items-center gap-3 rounded-full border border-gold/30 px-8 py-3 font-sans text-sm uppercase tracking-[0.25em] text-cream/80 transition-colors hover:border-gold/60 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
  >
    <span>{opening.buttonLabel}</span>

    <Sparkle
      aria-hidden="true"
      className="h-3.5 w-3.5 text-gold transition-transform duration-500 group-hover:rotate-90"
    />
  </motion.button>

  <motion.div
    aria-hidden="true"
    initial={{ opacity: 0 }}
    animate={{ opacity: [0, 1, 0.4, 1] }}
    transition={{
      duration: 6,
      delay: 2.5,
      repeat: Number.POSITIVE_INFINITY,
    }}
    className="pointer-events-none absolute bottom-10 z-10 h-1 w-1 rounded-full bg-gold/60"
  />
</motion.div>
      )}
    </AnimatePresence>
  )
}
