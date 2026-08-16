'use client'

import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type SecretContextValue = {
  reveal: (message: string) => void
}

const SecretContext = createContext<SecretContextValue | null>(null)

export function SecretProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const reveal = useCallback((next: string) => {
    setMessage(next)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setMessage(null), 4200)
  }, [])

  return (
    <SecretContext.Provider value={{ reveal }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-8 z-[60] flex justify-center px-6">
        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto max-w-sm rounded-full border border-gold/25 bg-midnight-deep/90 px-5 py-3 text-center font-handwritten text-lg text-cream/90 shadow-xl backdrop-blur-sm"
            >
              {message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SecretContext.Provider>
  )
}

export function useSecretReveal() {
  const ctx = useContext(SecretContext)
  if (!ctx) throw new Error('useSecretReveal must be used within SecretProvider')
  return ctx.reveal
}
