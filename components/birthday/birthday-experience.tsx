'use client'

import { useEffect, useState } from 'react'
import { useReducedMotion, useScroll } from 'framer-motion'
import { SkyBackground } from './sky-background'
import { OpeningGate } from './opening-gate'
import { RevealSection } from './reveal-section'
import { StoryTimelineSection } from './story-timeline-section'
import { GallerySection } from './gallery-section'
import { LoveCardsSection } from './love-cards-section'
import { EnvelopesSection } from './envelopes-section'
import { ConstellationSection } from './constellation-section'
import { WishesSection } from './wishes-section'
import { FinalGiftSection } from './final-gift-section'
import { FinalSunriseSection } from './final-sunrise-section'
import { FloatingNav } from './floating-nav'
import { MusicControl } from './music-control'
import { EasterEggs } from './easter-eggs'
import { SecretProvider } from '@/lib/secret-context'

export function BirthdayExperience() {
  const [entered, setEntered] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [entered])

  return (
    <SecretProvider>
      <div className="relative">
        <SkyBackground scrollYProgress={scrollYProgress} reducedMotion={Boolean(prefersReducedMotion)} />
        <OpeningGate open={!entered} onEnter={() => setEntered(true)} />
        <FloatingNav visible={entered} />
        <MusicControl visible={entered} />
        {entered && <EasterEggs />}

        <main className="relative z-10">
          <RevealSection />
          <StoryTimelineSection />
          <GallerySection />
          <LoveCardsSection />
          <EnvelopesSection />
          <ConstellationSection />
          <WishesSection />
          <FinalGiftSection />
          <FinalSunriseSection />
        </main>
      </div>
    </SecretProvider>
  )
}
