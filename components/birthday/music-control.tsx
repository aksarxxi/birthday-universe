'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { birthdayContent } from '@/src/data/birthdayContent'

export function MusicControl({ visible }: { visible: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [available, setAvailable] = useState(true)
  const [playing, setPlaying] = useState(false)

  const BASE_PATH =
    process.env.NODE_ENV === 'production' ? '/birthday-universe' : ''

  const musicSrc = `${BASE_PATH}${birthdayContent.music.src}`

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleError = () => setAvailable(false)

    audio.addEventListener('error', handleError)

    return () => audio.removeEventListener('error', handleError)
  }, [])

  if (!available) return null

  async function toggle() {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }

    try {
      await audio.play()
      setPlaying(true)
    } catch (error) {
      console.error('Music could not be played:', error)
      setAvailable(false)
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={musicSrc}
        loop
        preload="none"
      />

      <motion.button
        type="button"
        onClick={toggle}
        initial={{ opacity: 0 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.8 }}
        aria-label={playing ? 'Pause music' : 'Play music'}
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 bg-midnight-deep/60 text-cream/70 backdrop-blur-sm transition-colors hover:border-gold/40 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
      >
        {playing ? (
          <Pause className="h-4 w-4" strokeWidth={1.5} />
        ) : (
          <Play className="h-4 w-4" strokeWidth={1.5} />
        )}
      </motion.button>
    </>
  )
}