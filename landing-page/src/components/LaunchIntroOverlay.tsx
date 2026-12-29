import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MeeCrebitLogoMark } from './MeeCrebitLogoMark'

interface LaunchIntroOverlayProps {
  onComplete?: () => void
}

/**
 * High-end pitch-black OLED launch intro replicating meeCrebit's stacked logo reveal,
 * smoothly parting into the main landing page after ~1.35s (skippable on click or reduced motion).
 */
export function LaunchIntroOverlay({ onComplete }: LaunchIntroOverlayProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!visible) {
      onComplete?.()
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 1350)

    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
    }
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="meecrebit-launch-intro"
          role="presentation"
          onClick={() => {
            setVisible(false)
            onComplete?.()
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-black"
        >
          {/* Ambient breathing emerald glow behind logo */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1.1, opacity: 0.55 }}
            exit={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute h-[280px] w-[280px] rounded-full bg-emerald-500/25 blur-[95px] sm:h-[380px] sm:w-[380px]"
          />

          <motion.div
            className="relative z-10 flex flex-col items-center gap-4"
            initial={{ scale: 0.94 }}
            animate={{ scale: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <MeeCrebitLogoMark size="lg" animateEntrance />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs font-medium tracking-[0.22em] text-zinc-400 uppercase"
            >
              Track Every Rupee.
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
