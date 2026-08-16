'use client'

import { motion } from 'framer-motion'
import { Sun } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'
import { MediaFrame } from './media-frame'

export function FinalSunriseSection() {
  const { finalSunrise } = birthdayContent

  return (
    <section className="relative flex flex-col items-center gap-10 px-6 pb-32 pt-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        transition={{ duration: 1 }}
        className="w-full max-w-sm"
      >
        <MediaFrame
          src={finalSunrise.finalImage}
          alt="A final memory, together"
          aspect="aspect-[4/5]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="flex max-w-lg flex-col gap-4"
      >
        <p className="text-balance font-serif text-xl italic text-[oklch(0.3_0.04_50)] sm:text-2xl">
          {finalSunrise.line1}
        </p>
        <p className="text-balance font-serif text-lg italic text-[oklch(0.3_0.04_50)]/80 sm:text-xl">
          {finalSunrise.line2}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        aria-hidden="true"
        className="mt-6 text-[oklch(0.35_0.05_50)]"
      >
        <Sun className="h-6 w-6" strokeWidth={1.5} />
      </motion.div>
    </section>
  )
}
