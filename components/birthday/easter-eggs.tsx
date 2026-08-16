'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkle } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'
import { useSecretReveal } from '@/lib/secret-context'

/**
 * A handful of small, optional secrets scattered through the page:
 * - a quiet star in the corner of the screen
 * - the initials tucked into the footer
 * - a hidden star that only appears after enough scrolling
 * None of these are required to enjoy the site — they're just for the curious.
 */
export function EasterEggs() {
  const reveal = useSecretReveal()
  const [showLateStar, setShowLateStar] = useState(false)

  useEffect(() => {
    function onScroll() {
      const scrolled = window.scrollY + window.innerHeight
      const full = document.documentElement.scrollHeight
      if (scrolled / full > 0.85) setShowLateStar(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => reveal(birthdayContent.easterEggs.cornerStar)}
        aria-label="A small secret"
        className="fixed left-4 top-4 z-40 flex h-8 w-8 items-center justify-center text-cream/15 transition-colors hover:text-gold/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 rounded-full"
      >
        <Sparkle aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
      </button>

      <button
        type="button"
        onClick={() => reveal(birthdayContent.easterEggs.initials)}
        className="fixed bottom-5 right-5 z-40 font-handwritten text-lg text-cream/10 transition-colors hover:text-rose/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 rounded"
        aria-label="A small secret"
      >
        {birthdayContent.herName[0]}
        {birthdayContent.yourName[0]}
      </button>

      {showLateStar && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          onClick={() => reveal(birthdayContent.easterEggs.hiddenStar)}
          aria-label="A hidden star"
          className="fixed right-6 top-1/3 z-40 hidden h-3 w-3 items-center justify-center rounded-full bg-gold/40 shadow-[0_0_10px_2px_oklch(0.8_0.1_80/50%)] hover:bg-gold sm:flex"
        />
      )}
    </>
  )
}
