"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SectionHeading } from "./section-heading"
import { birthdayContent } from "@/src/data/birthdayContent"

// Deterministic pseudo-random layout so stars stay put across renders
// but still feel scattered like a real night sky.
function seededOffset(seed: number, range: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return (x - Math.floor(x)) * range
}

const constellationStars = birthdayContent.constellationMessages.map((memory, i) => {
  const cols = 5
  const col = i % cols
  const row = Math.floor(i / cols)
  const baseX = 10 + col * (80 / (cols - 1))
  const baseY = 12 + row * 22
  return {
  id: `star-${i}`,
  label: `Star ${i + 1}`,
  memory,
  x: Number(
    Math.min(92, Math.max(8, baseX + seededOffset(i + 1, 10) - 5)).toFixed(4)
  ),
  y: Number(
    Math.min(68, Math.max(6, baseY + seededOffset(i + 7, 10) - 5)).toFixed(4)
  ),
}
})

export function ConstellationSection() {
  const [activeId, setActiveId] = useState<string | null>(null)

  const lines = useMemo(() => {
    const segments: { x1: number; y1: number; x2: number; y2: number }[] = []
    for (let i = 0; i < constellationStars.length - 1; i++) {
      const a = constellationStars[i]
      const b = constellationStars[i + 1]
      segments.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y })
    }
    return segments
  }, [])

  const active = constellationStars.find((s) => s.id === activeId)

  return (
    <section
      id="constellation"
      className="relative py-28 px-6 md:py-40 md:px-12"
      aria-label="Memory constellation"
    >
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="A sky of us"
          title="The Constellation of You"
          subtitle="Every star is a moment. Trace the line, tap one, and let it glow."
        />
      </div>

      <div className="relative mx-auto mt-16 aspect-[4/3] w-full max-w-3xl">
        <svg
          viewBox="0 0 100 75"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          {lines.map((line, i) => (
            <motion.line
              key={i}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="oklch(0.72 0.06 290 / 35%)"
              strokeWidth="0.2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: i * 0.15 }}
            />
          ))}
        </svg>

        {constellationStars.map((star, i) => (
          <button
            key={star.id}
            type="button"
            onClick={() => setActiveId(star.id)}
            className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            style={{ left: `${star.x}%`, top: `${(star.y / 75) * 100}%` }}
            aria-label={`Reveal memory: ${star.label}`}
          >
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 + 0.3 }}
              className="relative flex h-3 w-3 items-center justify-center rounded-full bg-gold shadow-[0_0_12px_2px_oklch(0.8_0.1_80/70%)] transition-transform duration-300 group-hover:scale-150"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-40" />
            </motion.span>
            <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap font-serif text-xs text-cream/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {star.label}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-deep/80 px-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={active.label}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md rounded-2xl border border-gold/20 bg-card/90 p-8 text-center shadow-2xl"
            >
              <p className="font-serif text-sm uppercase tracking-[0.2em] text-gold/80">
                {active.label}
              </p>
              <p className="mt-4 font-serif text-lg leading-relaxed text-cream/90 md:text-xl">
                {active.memory}
              </p>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="mt-6 rounded-full border border-cream/20 px-5 py-2 text-sm text-cream/70 transition-colors hover:border-gold/50 hover:text-cream"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
