'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, X } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'
import { SectionHeading } from './section-heading'

export function EnvelopesSection() {
  const { envelopesSection, openWhen } = birthdayContent
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Chapter four" title={envelopesSection.title} subtitle={envelopesSection.subtitle} />

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {openWhen.map((envelope, i) => (
            <motion.button
              key={envelope.title}
              type="button"
              onClick={() => setOpenIndex(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="flex items-center gap-4 rounded-2xl border border-cream/10 bg-card/50 p-5 text-left backdrop-blur-sm transition-colors hover:border-rose/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rose/25 text-rose">
                <Mail className="h-4 w-4" strokeWidth={1.5} />
              </span>
              <span className="font-serif text-base italic text-cream/90 sm:text-lg">
                {envelope.title}
              </span>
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
              initial={{ opacity: 0, y: 30, rotateX: -25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: 12, rotateX: -10 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md rounded-2xl border border-rose/20 bg-gradient-to-b from-card to-midnight-deep p-8 text-center shadow-2xl"
              style={{ transformPerspective: 800 }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close"
                className="absolute right-4 top-4 text-cream/50 transition-colors hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
              <Mail aria-hidden="true" className="mx-auto mb-4 h-6 w-6 text-rose" strokeWidth={1.5} />
              <h3 className="font-serif text-xl italic text-cream sm:text-2xl">
                {openWhen[openIndex].title}
              </h3>
              <p className="mt-5 text-pretty font-handwritten text-xl leading-relaxed text-cream/85 sm:text-2xl">
                {openWhen[openIndex].message}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
