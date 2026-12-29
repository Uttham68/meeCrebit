import { useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, Check } from 'lucide-react'
import { FEATURES, SCREENSHOTS } from '../data/content'
import { MaskedHeading } from './MaskedHeading'

interface OrbitScrollShowcaseProps {
  onOpenDownload: () => void
  introDone: boolean
}

const SPRING_CFG = { stiffness: 210, damping: 34, mass: 0.9 }
const SLIDE_SCREENS = [
  SCREENSHOTS.hero,
  SCREENSHOTS.offlineFirst,
  SCREENSHOTS.smartBudgets,
  SCREENSHOTS.zeroAds,
]

/**
 * Orbit-inspired unified 4-act sticky scroll showcase:
 * - Single pure-black canvas (zero borders, zero seam edges between acts)
 * - ONE persistent Android device frame (full uncut aspect ratio!) that rises in 3D,
 *   glides Right -> Left -> Right, and horizontally slides between uploaded images 1.png -> 4.png
 * - ONE unified emerald glow riding smoothly behind the phone at all times
 */
export function OrbitScrollShowcase({ onOpenDownload, introDone }: OrbitScrollShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeAct, setActiveAct] = useState(0)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  const smooth = useSpring(scrollYProgress, SPRING_CFG)

  // Continuous Act index for subtle progress indicator & screen slide trigger
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = v < 0.22 ? 0 : v < 0.48 ? 1 : v < 0.74 ? 2 : 3
    setActiveAct((prev) => (prev === next ? prev : next))
  })

  // Phone 3D transform choreography across 4 acts:
  // At scroll 0, phone rests cleanly BELOW the Hero headline/CTAs (zero overlap at 754px+ height).
  // Once settled in Acts 2-4, rotateX & rotateY sit flat at 0deg so pixels render 100% native & razor-sharp.
  const phoneX = useTransform(
    smooth,
    [0, 0.12, 0.24, 0.44, 0.54, 0.70, 0.80, 1],
    [0, 0, 305, 305, -305, -305, 305, 305]
  )
  const phoneY = useTransform(
    smooth,
    [0, 0.12, 0.24, 1],
    [455, 240, 34, 34]
  )
  const phoneScale = useTransform(
    smooth,
    [0, 0.14, 0.24, 1],
    [1.0, 1.0, 1.0, 1.0]
  )
  const phoneRotateX = useTransform(
    smooth,
    [0, 0.14, 0.24, 1],
    [14, 6, 0, 0]
  )
  const phoneRotateY = useTransform(
    smooth,
    [0, 0.22, 1],
    [0, 0, 0]
  )

  // Unified ambient emerald glow glides & rotates smoothly WITH the phone (zero hard seam!)
  const glowX = useTransform(
    smooth,
    [0, 0.24, 0.44, 0.54, 0.70, 0.80, 1],
    [0, 305, 305, -305, -305, 305, 305]
  )
  const glowY = useTransform(smooth, [0, 0.24, 1], [190, 20, 20])
  const glowRotate = useTransform(smooth, [0, 0.33, 0.66, 1], [0, 90, 220, 320])
  const glowOpacity = useTransform(smooth, [0, 0.22, 0.85, 1], [0.65, 0.5, 0.5, 0.28])

  // Act 1 Hero copy stays above phone (z-40) and fades cleanly upward as you scroll into Act 2
  const heroOpacity = useTransform(smooth, [0, 0.10, 0.19], [1, 0.6, 0])
  const heroY = useTransform(smooth, [0, 0.20], [0, -68])
  const heroScale = useTransform(smooth, [0, 0.20], [1, 0.9])

  // Act 2 ("Offline. First." — left column)
  const act2Opacity = useTransform(smooth, [0.18, 0.26, 0.42, 0.49], [0, 1, 1, 0])
  const act2Y = useTransform(smooth, [0.18, 0.26, 0.42, 0.49], [46, 0, 0, -42])

  // Act 3 ("Smart. Budgets." — right column)
  const act3Opacity = useTransform(smooth, [0.46, 0.54, 0.68, 0.75], [0, 1, 1, 0])
  const act3Y = useTransform(smooth, [0.46, 0.54, 0.68, 0.75], [46, 0, 0, -42])

  // Act 4 ("Zero. Ads." — left column, stays crisp until unstick!)
  const act4Opacity = useTransform(smooth, [0.72, 0.80, 1], [0, 1, 1])
  const act4Y = useTransform(smooth, [0.72, 0.80, 1], [46, 0, 0])

  return (
    <section id="features" className="relative bg-black">
      {/* ==================== DESKTOP STICKY 4-ACT CHOREOGRAPHY ==================== */}
      <div
        ref={trackRef}
        className="relative hidden h-[440vh] overflow-visible lg:block"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          {/* Unified Orbit-style ambient emerald linear glow (zero seam clipping) */}
          <motion.div
            aria-hidden="true"
            style={{ x: glowX, y: glowY, rotate: glowRotate, opacity: glowOpacity }}
            className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          >
            <div className="h-full w-full rounded-full bg-gradient-to-b from-[#22ff88]/55 via-[#10b981]/35 to-white/10" />
          </motion.div>

          {/* Act 1: Hero Title & CTAs (z-40 & compact top offset so buttons stay 100% clear & clickable) */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
            className="pointer-events-auto absolute inset-x-0 top-[82px] z-40 mx-auto flex max-w-4xl flex-col items-center px-8 text-center will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black px-4 py-1.5 text-sm font-medium tracking-tight text-zinc-300"
            >
              <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />
              100% Offline Android SMS Finance Tracker
            </motion.div>

            <MaskedHeading
              as="h1"
              immediate={introDone}
              lines={['Track Every', 'Rupee.']}
              className="text-[4rem] sm:text-[4.8rem] xl:text-[5.2rem]"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg md:text-xl"
            >
              Calm, automatic spending clarity built straight on your device. Zero bank logins, zero cloud sync, zero ads.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex items-center gap-3"
            >
              <button
                type="button"
                onClick={onOpenDownload}
                className="cta-glow-ring cursor-pointer"
              >
                <span className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold tracking-tight text-black">
                  Download APK
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetTop = (trackRef.current?.offsetTop ?? 0) + window.innerHeight * 1.15
                  window.scrollTo({ top: targetTop, behavior: 'smooth' })
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-7 py-3 text-base font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
              >
                Explore features
                <ArrowDown className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>

          {/* Act 2 Copy: Offline. First. (Left Column) */}
          <motion.div
            style={{ opacity: act2Opacity, y: act2Y }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 mx-auto max-w-7xl -translate-y-1/2 px-10"
          >
            <div className="max-w-lg text-left">
              <FeatureCopyBlock feature={FEATURES[0]} />
            </div>
          </motion.div>

          {/* Act 3 Copy: Smart. Budgets. (Right Column) */}
          <motion.div
            style={{ opacity: act3Opacity, y: act3Y }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 mx-auto flex max-w-7xl -translate-y-1/2 justify-end px-10"
          >
            <div className="max-w-lg text-left">
              <FeatureCopyBlock feature={FEATURES[1]} />
            </div>
          </motion.div>

          {/* Act 4 Copy: Zero. Ads. (Left Column) */}
          <motion.div
            style={{ opacity: act4Opacity, y: act4Y }}
            className="pointer-events-none absolute inset-x-0 top-1/2 z-10 mx-auto max-w-7xl -translate-y-1/2 px-10"
          >
            <div className="max-w-lg text-left">
              <FeatureCopyBlock feature={FEATURES[2]} />
            </div>
          </motion.div>

          {/* Persistent 3D Android Phone Frame — FULL UNCUT proportions at all times */}
          <div
            className="pointer-events-none relative z-30 flex items-center justify-center"
            style={{ perspective: '1100px' }}
          >
            <motion.div
              style={{
                x: phoneX,
                y: phoneY,
                scale: phoneScale,
                rotateX: phoneRotateX,
                rotateY: phoneRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="will-change-transform"
            >
              {/* Larger, wider, 100% native-quality phone frame — pure pitch-black OLED bezel */}
              <div className="relative h-[78vh] max-h-[730px] min-h-[540px] aspect-[1205/2531] rounded-[36px] border border-white/12 bg-black p-[6px] shadow-[0_36px_110px_-18px_rgba(0,0,0,0.98)] ring-1 ring-white/5">
                {/* Hardware side buttons */}
                <span
                  aria-hidden="true"
                  className="absolute top-[22%] -right-[2px] h-14 w-[2px] rounded-full bg-white/15"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[18%] -left-[2px] h-9 w-[2px] rounded-full bg-white/12"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[28%] -left-[2px] h-9 w-[2px] rounded-full bg-white/12"
                />

                {/* Screen aperture with Orbit-style horizontal sliding screenshot strip */}
                <div className="relative h-full w-full overflow-hidden rounded-[29px] bg-black">
                  {/* Front camera punch-hole */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 left-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-white/15 bg-black"
                  />

                  <motion.div
                    className="flex h-full w-full will-change-transform"
                    animate={{ x: `${-activeAct * 100}%` }}
                    transition={{ type: 'spring', stiffness: 220, damping: 32, mass: 0.9 }}
                  >
                    {SLIDE_SCREENS.map((screen, idx) => (
                      <img
                        key={screen.src}
                        src={screen.src}
                        alt={screen.alt}
                        width={1205}
                        height={2531}
                        decoding="sync"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        className="h-full w-full shrink-0 select-none object-cover object-top"
                      />
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Minimal right-edge act progress rail */}
          <div
            className="pointer-events-none fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 lg:flex"
            aria-hidden="true"
          >
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`block rounded-full transition-all duration-300 ${
                  activeAct === dot
                    ? 'h-6 w-1.5 bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.75)]'
                    : 'h-1.5 w-1.5 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ==================== MOBILE / TABLET CLEAN STACKED CHOREOGRAPHY ==================== */}
      <div className="relative flex flex-col gap-20 px-5 pt-24 pb-16 lg:hidden">
        {/* Mobile Hero */}
        <div className="relative flex flex-col items-center text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-24 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[100px]"
          />
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black px-4 py-1.5 text-xs font-medium tracking-tight text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />
            100% Offline Android Tracker
          </div>
          <MaskedHeading
            as="h1"
            immediate={introDone}
            lines={['Track Every', 'Rupee.']}
            className="text-[3.25rem] sm:text-7xl"
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
            Calm, automatic spending clarity built straight on your device. Zero bank logins, zero cloud sync, zero ads.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenDownload}
              className="cta-glow-ring cursor-pointer"
            >
              <span className="inline-flex items-center justify-center rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-black">
                Download APK
              </span>
            </button>
          </div>
          <MobilePhoneCard screen={SCREENSHOTS.hero} priority />
        </div>

        {/* Mobile Features */}
        {FEATURES.map((feature) => (
          <motion.div
            key={feature.id}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-8 text-center"
          >
            <div className="max-w-md">
              <FeatureCopyBlock feature={feature} centered />
            </div>
            <MobilePhoneCard screen={feature.screenshot} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function FeatureCopyBlock({
  feature,
  centered = false,
}: {
  feature: (typeof FEATURES)[number]
  centered?: boolean
}) {
  return (
    <div className={centered ? 'flex flex-col items-center text-center' : 'flex flex-col items-start text-left'}>
      <span className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
        {feature.eyebrow}
      </span>
      <h2 className="font-bold tracking-tighter leading-[1.08] text-white text-5xl sm:text-7xl xl:text-[5rem]">
        {feature.titleLines.map((line, i) => (
          <span key={line} className="block pb-[0.06em]">
            {i === 0 ? (
              <span className="text-emerald-gradient">{line.replace('.', '')}</span>
            ) : (
              <span>{line.replace('.', '')}</span>
            )}
            <span className="text-[#10B981]">.</span>
          </span>
        ))}
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-zinc-400 sm:text-xl">
        {feature.description}
      </p>
      <ul className="mt-7 flex flex-col gap-3 text-left">
        {feature.highlights.map((item) => (
          <li key={item} className="flex items-center gap-3 text-base font-medium text-zinc-200 sm:text-lg">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function MobilePhoneCard({
  screen,
  priority = false,
}: {
  screen: { src: string; alt: string }
  priority?: boolean
}) {
  return (
    <div className="relative mt-8 flex justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[95px]"
      />
      <div className="relative z-10 w-[320px] sm:w-[370px] aspect-[1205/2531] rounded-[36px] border border-white/12 bg-black p-[6px] shadow-2xl">
        <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-black">
          <img
            src={screen.src}
            alt={screen.alt}
            width={1205}
            height={2531}
            decoding="sync"
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  )
}
