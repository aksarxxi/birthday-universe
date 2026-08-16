'use client'

import { motion } from 'framer-motion'
import { birthdayContent } from '@/src/data/birthdayContent'
import { SectionHeading } from './section-heading'

export function WishesSection() {
  const { wishesSection, wishes } = birthdayContent

  return (
    <section id="wishes" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="Chapter five" title={wishesSection.title} />

        <ul className="mt-16 flex flex-col gap-8">
          {wishes.map((wish, i) => (
            <motion.li
              key={wish}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="flex items-start gap-4"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_8px_2px_oklch(0.8_0.1_80/60%)]"
              />
              <p className="text-pretty font-serif text-xl italic leading-relaxed text-cream/85 sm:text-2xl">
                {wish}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
