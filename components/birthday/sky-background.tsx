'use client'

import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { StarfieldCanvas } from './starfield-canvas'

type SkyBackgroundProps = {
  scrollYProgress: MotionValue<number>
  reducedMotion: boolean
}

export function SkyBackground({ scrollYProgress, reducedMotion }: SkyBackgroundProps) {
  const fadeRef = useRef(0)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    // Stars fade out as we approach the sunrise (last 25% of the journey).
    fadeRef.current = Math.max(0, (v - 0.72) / 0.28)
  })

  const top = useTransform(
    scrollYProgress,
    [0, 0.45, 0.72, 0.9, 1],
    [
      'oklch(0.09 0.015 265)',
      'oklch(0.145 0.025 270)',
      'oklch(0.22 0.05 300)',
      'oklch(0.55 0.08 45)',
      'oklch(0.78 0.09 60)',
    ],
  )
  const bottom = useTransform(
    scrollYProgress,
    [0, 0.45, 0.72, 0.9, 1],
    [
      'oklch(0.145 0.02 265)',
      'oklch(0.19 0.03 275)',
      'oklch(0.4 0.09 30)',
      'oklch(0.72 0.1 55)',
      'oklch(0.92 0.06 75)',
    ],
  )
  const glowOpacity = useTransform(scrollYProgress, [0.6, 0.85, 1], [0, 0.5, 0.9])
  const glowY = useTransform(scrollYProgress, [0.6, 1], ['70%', '18%'])

  const background = useMotionTemplate`linear-gradient(180deg, ${top}, ${bottom})`

return (
  <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    {/* Animated sky */}
    <motion.div
      className="absolute inset-0 z-0"
      style={{ background }}
    />

    {/* Sunrise glow */}
    <motion.div
      aria-hidden="true"
      className="absolute left-1/2 z-0 h-[60vmax] w-[60vmax] -translate-x-1/2 rounded-full blur-3xl"
      style={{
        top: glowY,
        opacity: glowOpacity,
        background:
          'radial-gradient(circle, oklch(0.88 0.08 70 / 90%) 0%, oklch(0.82 0.09 55 / 40%) 45%, transparent 75%)',
      }}
    />

    {/* Persistent stars */}
    <div className="pointer-events-none absolute inset-0 z-10">
      <StarfieldCanvas
        fadeRef={fadeRef}
        reducedMotion={reducedMotion}
      />
    </div>

    {/* Very subtle bottom atmosphere */}
    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-transparent via-transparent to-midnight-deep/10" />
  </div>
)
}
