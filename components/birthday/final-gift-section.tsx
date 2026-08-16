'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkle } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'

export function FinalGiftSection() {
  const { finalGift, finalMessage, herName } = birthdayContent
  const [opened, setOpened] = useState(false)

  return (
    <section
      id="final"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-28 text-center"
    >
      {/* 
        Cinematic contrast layer.
        The sunrise remains visible, but the center becomes
        slightly darker so the final interaction stays readable.
      */}
      
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="closed"
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex flex-col items-center gap-8"
          >
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-serif text-2xl italic text-midnight-deep sm:text-3xl"
            >
              {finalGift.preLine1}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif text-2xl italic text-midnight-deep sm:text-3xl"
            >
              {finalGift.preLine2}
            </motion.p>

            <motion.button
              type="button"
              onClick={() => setOpened(true)}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{
                duration: 0.8,
                delay: 0.4,
                type: 'spring',
              }}
              className="group relative flex h-32 w-32 items-center justify-center rounded-full border border-gold/70 bg-midnight-deep/10 shadow-[0_0_35px_8px_rgba(212,170,92,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-40 sm:w-40"
              aria-label={finalGift.giftPrompt}
            >
              {/* Inner glow */}
              <span
                aria-hidden="true"
                className="absolute inset-3 rounded-full bg-gold/10 blur-xl transition-all duration-500 group-hover:bg-gold/20"
              />

              <motion.span
                aria-hidden="true"
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'easeInOut',
                }}
                className="relative z-10 text-gold drop-shadow-[0_0_12px_rgba(240,195,100,0.8)]"
              >
                <Sparkle
                  className="h-10 w-10 sm:h-12 sm:w-12"
                  strokeWidth={1.25}
                />
              </motion.span>

              <span
                className="absolute -bottom-9 whitespace-nowrap font-sans text-xs font-medium uppercase tracking-[0.28em] text-midnight-deep transition-colors duration-300 group-hover:text-gold"
              >
                {finalGift.giftPrompt}
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex max-w-2xl flex-col items-center gap-8"
          >
            <p className="font-serif text-xl italic text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-2xl">
              {finalGift.revealLine1}
            </p>

            <p className="text-balance font-serif text-2xl italic text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] sm:text-3xl">
              {finalGift.revealLine2}
            </p>

            <div className="mt-4 h-px w-24 bg-gradient-to-r from-transparent via-gold/70 to-transparent shadow-[0_0_10px_rgba(220,175,90,0.4)]" />

            <p className="whitespace-pre-line text-pretty font-sans text-sm leading-relaxed text-cream/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:text-base">
              {finalMessage}
            </p>

            <p className="mt-4 font-handwritten text-2xl text-rose-200 drop-shadow-[0_2px_6px_rgba(80,35,55,0.45)] sm:text-3xl">
              Happy Birthday, {herName}.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}