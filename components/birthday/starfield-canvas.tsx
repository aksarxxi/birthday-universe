'use client'

import { useEffect, useRef } from 'react'

type Star = {
  x: number
  y: number
  radius: number
  baseAlpha: number
  twinkleSpeed: number
  twinklePhase: number
  driftX: number
  driftY: number
}

type StarfieldCanvasProps = {
  /** 0 = full night density, 1 = sunrise (stars mostly faded) */
  fadeRef: React.RefObject<number>
  reducedMotion: boolean
}

export function StarfieldCanvas({ fadeRef, reducedMotion }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let stars: Star[] = []
    let raf = 0
    let mouseX = width / 2
    let mouseY = height / 2

    const isMobile = width < 640
    const starCount = isMobile ? 90 : 200

    function resize() {
      if (!canvas) return
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx?.scale(dpr, dpr)
      seedStars()
    }

    function seedStars() {
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.3 + 0.3,
        baseAlpha: Math.random() * 0.6 + 0.3,
        twinkleSpeed: Math.random() * 0.015 + 0.004,
        twinklePhase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.02,
        driftY: (Math.random() - 0.5) * 0.02,
      }))
    }

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reducedMotion) window.addEventListener('mousemove', onMouseMove)

    let t = 0
    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      const fade = fadeRef.current ?? 0
      const globalAlpha = Math.max(0, 1 - fade * 1.15)

      if (globalAlpha > 0.01) {
        for (const star of stars) {
          t += 0
          const twinkle = reducedMotion
            ? star.baseAlpha
            : star.baseAlpha *
              (0.6 + 0.4 * Math.sin(star.twinklePhase + performance.now() * star.twinkleSpeed))

          const parallaxX = reducedMotion ? 0 : (mouseX - width / 2) * 0.005 * (star.radius)
          const parallaxY = reducedMotion ? 0 : (mouseY - height / 2) * 0.005 * (star.radius)

          if (!reducedMotion) {
            star.x += star.driftX
            star.y += star.driftY
            if (star.x < 0) star.x = width
            if (star.x > width) star.x = 0
            if (star.y < 0) star.y = height
            if (star.y > height) star.y = 0
          }

          ctx.beginPath()
          ctx.arc(star.x + parallaxX, star.y + parallaxY, star.radius, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(250, 246, 235, ${twinkle * globalAlpha})`
          ctx.fill()
        }
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [fadeRef, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  )
}
