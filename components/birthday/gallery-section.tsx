'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { birthdayContent } from '@/src/data/birthdayContent'
import { SectionHeading } from './section-heading'
import { MediaFrame } from './media-frame'
import { MemoryLightbox } from './memory-lightbox'

const ROTATIONS = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.5]

export function GallerySection() {
  const { gallerySection, gallery } = birthdayContent
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section id="gallery" className="relative px-6 py-28 sm:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Chapter two" title={gallerySection.title} subtitle={gallerySection.subtitle} />

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-8 md:grid-cols-4">
          {gallery.map((photo, i) => (
            <motion.div
              key={photo.id}
              onClick={() => setActiveIndex(i)}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: ROTATIONS[i % ROTATIONS.length] }}
              whileHover={{ scale: 1.04, rotate: 0, zIndex: 10 }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className="group relative rounded-2xl bg-card p-1.5 text-left shadow-lg shadow-midnight-deep/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
              aria-label={`Open memory: ${photo.caption}`}
            >
              <MediaFrame src={photo.image} video={photo.video} alt={photo.caption} aspect="aspect-square" />
              <div className="mt-1.5 flex flex-col gap-0.5 px-1 pb-1">
                <span className="font-sans text-[10px] uppercase tracking-[0.15em] text-gold/60">
                  {photo.date}
                </span>
                <span className="truncate font-serif text-sm italic text-cream/85">{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <MemoryLightbox
        photos={gallery}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  )
}
