'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { birthdayContent } from '@/src/data/birthdayContent'

export function FloatingNav({ visible }: { visible: boolean }) {
  const [active, setActive] = useState(birthdayContent.nav[0]?.id)

  useEffect(() => {
    if (!visible) return
    const sections = birthdayContent.nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [visible])

  if (!visible) return null

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.6 }}
      aria-label="Section navigation"
      className="fixed right-4 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-end gap-4 sm:right-6 sm:flex"
    >
      {birthdayContent.nav.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className="group flex items-center gap-3"
          aria-current={active === item.id ? 'true' : undefined}
        >
          <span
            className={`font-sans text-[11px] uppercase tracking-[0.2em] transition-colors ${
              active === item.id ? 'text-gold' : 'text-cream/0 group-hover:text-cream/60'
            }`}
          >
            {item.label}
          </span>
          <span
            className={`block h-1.5 w-1.5 rounded-full transition-all ${
              active === item.id ? 'scale-125 bg-gold' : 'bg-cream/30 group-hover:bg-cream/60'
            }`}
          />
        </a>
      ))}
    </motion.nav>
  )
}
