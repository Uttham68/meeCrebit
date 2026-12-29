import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface PhoneMockupProps {
  src: string
  alt: string
  parallaxRange?: [number, number]
  breathingGlow?: boolean
  glowIntensity?: 'hero' | 'feature'
  showGlow?: boolean
  className?: string
  priority?: boolean
}

export function PhoneMockup({
  src,
  alt,
  parallaxRange = [36, -36],
  breathingGlow = false,
  glowIntensity = 'feature',
  showGlow = true,
  className = '',
  priority = false,
}: PhoneMockupProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], parallaxRange)

  return (
    <div ref={wrapperRef} className={`relative flex justify-center ${className}`}>
      {/* Soft ambient emerald radial glow behind the device frame */}
      {showGlow && (
        <motion.div
          aria-hidden="true"
          className={
            glowIntensity === 'hero'
              ? 'pointer-events-none absolute -top-12 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px] sm:h-[520px] sm:w-[520px]'
              : 'pointer-events-none absolute top-1/2 left-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[110px] sm:h-[380px] sm:w-[380px]'
          }
          animate={
            breathingGlow
              ? {
                  scale: [0.95, 1.07, 0.95],
                  opacity: [0.6, 0.95, 0.6],
                }
              : undefined
          }
          transition={
            breathingGlow
              ? {
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              : undefined
          }
        />
      )}

      {/* Scroll-linked parallax Android device bezel */}
      <motion.div
        style={{ y }}
        className="relative z-10 w-[264px] will-change-transform sm:w-[300px] lg:w-[320px]"
      >
        <div className="relative rounded-[44px] border border-white/15 bg-zinc-950 p-[8px] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.95)] ring-1 ring-white/5">
          {/* Subtle hardware edge sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[44px] bg-gradient-to-b from-white/12 via-transparent to-white/5 opacity-60"
          />

          {/* Side hardware buttons */}
          <span
            aria-hidden="true"
            className="absolute top-28 -right-[2px] h-14 w-[2px] rounded-full bg-white/15"
          />
          <span
            aria-hidden="true"
            className="absolute top-24 -left-[2px] h-9 w-[2px] rounded-full bg-white/12"
          />
          <span
            aria-hidden="true"
            className="absolute top-36 -left-[2px] h-9 w-[2px] rounded-full bg-white/12"
          />

          {/* Screen aperture */}
          <div className="relative overflow-hidden rounded-[36px] bg-black">
            {/* Minimal punch-hole front camera */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-white/10 bg-black"
            />

            <img
              src={src}
              alt={alt}
              width={1078}
              height={2399}
              loading={priority ? 'eager' : 'lazy'}
              className="block h-auto w-full select-none object-cover"
            />

            {/* Subtle top glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.04] to-transparent"
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}
