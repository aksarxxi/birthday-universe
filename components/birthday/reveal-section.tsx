'use client'

import { motion } from 'framer-motion'
import { birthdayContent } from '@/src/data/birthdayContent'

export function RevealSection() {
  const { reveal, herName } = birthdayContent

  return (
    <section
      id="opening"
      className="relative flex min-h-[100svh] flex-col items-center justify-center gap-8 px-6 py-24 text-center"
    >
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
        transition={{ duration: 0.9 }}
        className="max-w-md text-balance font-serif text-2xl italic text-cream/80 sm:text-3xl"
      >
        {reveal.line1}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-20% 0px -20% 0px' }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="max-w-lg text-balance font-serif text-2xl italic text-cream/80 sm:text-3xl"
      >
        {reveal.line2}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-4"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 scale-150 rounded-full bg-gold/20 blur-2xl"
        />
        <h1 className="text-balance font-serif text-4xl italic text-cream text-shadow-glow sm:text-6xl">
          Happy Birthday, {herName} <span className="text-rose">&hearts;</span>
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="mt-4 font-sans text-sm uppercase tracking-[0.3em] text-cream/50"
      >
        {reveal.line3}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-cream/40"
      >
        <span className="font-sans text-[11px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-cream/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}
