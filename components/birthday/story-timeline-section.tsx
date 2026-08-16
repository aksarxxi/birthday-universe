'use client'

import { motion } from 'framer-motion'
import { Sparkle } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'
import { SectionHeading } from './section-heading'
import { MediaFrame } from './media-frame'

export function StoryTimelineSection() {
  const { storyIntro, timeline, yesMoment } = birthdayContent

  return (
    <section id="story" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Chapter one" title={storyIntro.title} subtitle={storyIntro.lead} />

        <div className="relative mt-20 flex flex-col gap-24">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/25 to-transparent sm:block"
          />

          {timeline.map((moment, index) => (
            <motion.div
              key={moment.date}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col items-center gap-6 sm:flex-row sm:gap-12 ${
                index % 2 === 1 ? 'sm:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full max-w-sm sm:w-1/2">
                <MediaFrame src={moment.image} alt={moment.title} aspect="aspect-[4/5]" />
              </div>

              <div className="flex w-full flex-col items-center gap-3 text-center sm:w-1/2 sm:items-start sm:text-left">
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-gold/70">
                  {moment.date}
                </span>
                <h3 className="font-serif text-2xl italic text-cream sm:text-3xl">{moment.title}</h3>
                <p className="max-w-sm text-pretty font-sans text-sm leading-relaxed text-cream/65 sm:text-base">
                  {moment.message}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_16px_4px_oklch(0.8_0.1_80_/_50%)] sm:block"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          transition={{ duration: 0.9 }}
          className="mx-auto mt-24 flex max-w-md flex-col items-center gap-4 text-center"
        >
          <Sparkle aria-hidden="true" className="h-6 w-6 text-rose" strokeWidth={1.5} />
          <p className="font-serif text-2xl italic text-cream sm:text-3xl">{yesMoment.line1}</p>
          <p className="max-w-sm text-pretty font-sans text-sm text-cream/60 sm:text-base">
            {yesMoment.line2}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
