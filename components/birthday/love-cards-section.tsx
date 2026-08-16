'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'
import { SectionHeading } from './section-heading'

export function LoveCardsSection() {
  const { loveSection, thingsILove } = birthdayContent
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Chapter three" title={loveSection.title} subtitle={loveSection.subtitle} />

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {thingsILove.map((card, i) => (
            <motion.button
              key={card.title}
              type="button"
              onClick={() => setOpenIndex(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="flex min-h-32 flex-col items-start justify-between gap-3 rounded-2xl border border-cream/10 bg-card/60 p-5 text-left backdrop-blur-sm transition-colors hover:border-gold/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            >
              <h3 className="font-serif text-lg italic text-cream sm:text-xl">{card.title}</h3>
              <p className="font-sans text-xs text-cream/55 sm:text-sm">{card.shortText}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-deep/85 px-6 backdrop-blur-md"
            onClick={() => setOpenIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md rounded-3xl border border-gold/20 bg-card p-8 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close"
                className="absolute right-4 top-4 text-cream/50 transition-colors hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-serif text-2xl italic text-cream">{thingsILove[openIndex].title}</h3>
              <p className="mt-4 text-pretty font-sans text-sm leading-relaxed text-cream/70 sm:text-base">
                {thingsILove[openIndex].fullMessage}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
