import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  BellRing,
  Check,
  FileSpreadsheet,
  Fingerprint,
  MessageSquareText,
  PieChart,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react'
import { AVATAR_STACK, COMPARISON_CARDS, TESTIMONIALS } from '../data/content'
import { MaskedHeading } from './MaskedHeading'

const SPRING_CFG = { stiffness: 200, damping: 34, mass: 0.9 }

const INNER_ORBIT_ICONS = [
  { Icon: MessageSquareText, label: 'SMS Parser', angle: 0 },
  { Icon: ShieldCheck, label: 'Offline Vault', angle: 90 },
  { Icon: PieChart, label: 'Budgets', angle: 180 },
  { Icon: Fingerprint, label: 'Biometric', angle: 270 },
]

const OUTER_ORBIT_ICONS = [
  { Icon: FileSpreadsheet, label: 'CSV Export', angle: 45 },
  { Icon: BellRing, label: 'Bill Alerts', angle: 135 },
  { Icon: Sparkles, label: 'Auto-Learn', angle: 225 },
  { Icon: Wallet, label: 'Safe Pace', angle: 315 },
]

export function OrbitMidSections() {
  // Section 2: Comparison Fan
  const fanRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: fanRaw } = useScroll({
    target: fanRef,
    offset: ['start end', 'end start'],
  })
  const fan = useSpring(fanRaw, SPRING_CFG)
  const titleParallaxY = useTransform(fan, [0, 1], [40, -50])
  const leftCardX = useTransform(fan, [0.15, 0.65], [24, -26])
  const leftCardRotate = useTransform(fan, [0.15, 0.65], [-2, -6])
  const rightCardX = useTransform(fan, [0.15, 0.65], [-24, 26])
  const rightCardRotate = useTransform(fan, [0.15, 0.65], [2, 6])

  // Section 3: Concentric Orbit Portal Zoom-Through
  const orbitRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: orbitRaw } = useScroll({
    target: orbitRef,
    offset: ['start start', 'end end'],
  })
  const orbit = useSpring(orbitRaw, SPRING_CFG)
  const orbitScale = useTransform(orbit, [0, 0.45, 0.95], [1, 1.08, 3.6])
  const orbitOpacity = useTransform(orbit, [0, 0.55, 0.92], [1, 1, 0])
  const orbitTitleY = useTransform(orbit, [0.15, 0.85], [0, -180])
  const orbitTitleOpacity = useTransform(orbit, [0, 0.48, 0.78], [1, 1, 0])
  const orbitGlowScale = useTransform(orbit, [0, 0.9], [1, 3.8])
  const orbitGlowOpacity = useTransform(orbit, [0, 0.6, 0.95], [0.35, 0.45, 0])

  // Section 4: Trusted by Early Users (subtle inward avatar drift)
  const trustRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: trustRaw } = useScroll({
    target: trustRef,
    offset: ['start end', 'end start'],
  })
  const trust = useSpring(trustRaw, SPRING_CFG)
  const avatarSpread = useTransform(trust, [0, 0.5, 1], [1.35, 1, 0.85])

  return (
    <div className="relative bg-black">
      {/* ==================== SECTION 2: "Say bye to manual tracking" FANNED CARDS ==================== */}
      <section
        ref={fanRef}
        className="relative overflow-hidden px-5 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-28"
      >
        <motion.div
          style={{ y: titleParallaxY }}
          className="mx-auto max-w-5xl text-center will-change-transform"
        >
          <MaskedHeading
            lines={['Say bye to manual tracking']}
            accentWords={['bye']}
            className="text-5xl sm:text-7xl md:text-[5.25rem]"
          />
          <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-xl">
            Replace cluttered spreadsheets and ad-heavy cloud apps with one calm, private ledger.
          </p>
        </motion.div>

        {/* 3 fanned comparison cards dissolving cleanly at the bottom edge */}
        <div className="mask-fade-bottom mx-auto mt-16 grid max-w-6xl items-stretch gap-6 md:grid-cols-3 md:gap-5">
          {COMPARISON_CARDS.map((card, idx) => {
            const motionStyle =
              idx === 0
                ? { x: leftCardX, rotate: leftCardRotate }
                : idx === 2
                  ? { x: rightCardX, rotate: rightCardRotate }
                  : undefined

            return (
              <motion.div
                key={card.title}
                style={motionStyle}
                className={`relative rounded-3xl border p-8 pb-20 will-change-transform sm:p-9 sm:pb-24 ${
                  card.highlight
                    ? 'z-20 border-emerald-500/35 bg-black shadow-[0_0_60px_-20px_rgba(16,185,129,0.4)]'
                    : 'z-10 border-white/[0.09] bg-black'
                }`}
              >
                <span
                  className={`text-xs font-bold uppercase tracking-[0.2em] ${
                    card.highlight ? 'text-emerald-400' : 'text-zinc-500'
                  }`}
                >
                  {card.badge}
                </span>
                <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400 sm:text-base">{card.subtitle}</p>

                <ul className="mt-7 space-y-3.5">
                  {card.points.map((pt) => (
                    <li
                      key={pt}
                      className={`flex items-start gap-3 text-base ${
                        card.highlight ? 'text-zinc-200' : 'text-zinc-400'
                      }`}
                    >
                      <Check
                        className={`mt-1 h-4 w-4 shrink-0 ${
                          card.highlight ? 'text-emerald-400' : 'text-zinc-600'
                        }`}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ==================== SECTION 3: "Integrates every feature." ORBIT PORTAL ZOOM-THROUGH ==================== */}
      <section ref={orbitRef} className="relative h-[195vh] overflow-visible bg-black">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          {/* Unified emerald glow zooming through */}
          <motion.div
            aria-hidden="true"
            style={{ scale: orbitGlowScale, opacity: orbitGlowOpacity }}
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-gradient-to-b from-[#22ff88]/50 via-[#10b981]/30 to-white/10 blur-[110px] sm:h-[420px] sm:w-[420px]"
          />

          {/* Counter-rotating concentric Orbit rings + camera zoom-through */}
          <motion.div
            style={{ scale: orbitScale, opacity: orbitOpacity }}
            className="pointer-events-none relative flex items-center justify-center will-change-transform"
          >
            {/* Outer ring (CCW) */}
            <div className="orbit-ring-ccw absolute h-[360px] w-[360px] rounded-full border border-white/10 sm:h-[580px] sm:w-[580px]">
              {OUTER_ORBIT_ICONS.map(({ Icon, label, angle }) => (
                <div
                  key={label}
                  className="absolute top-1/2 left-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translate(clamp(180px, 28vw, 290px)) rotate(-${angle}deg) translate(-50%, -50%)`,
                  }}
                >
                  <div className="orbit-badge-counter-ccw flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/25 bg-black text-emerald-400 shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)] sm:h-14 sm:w-14">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                </div>
              ))}
            </div>

            {/* Inner ring (CW) */}
            <div className="orbit-ring-cw absolute h-[235px] w-[235px] rounded-full border border-emerald-500/20 sm:h-[380px] sm:w-[380px]">
              {INNER_ORBIT_ICONS.map(({ Icon, label, angle }) => (
                <div
                  key={label}
                  className="absolute top-1/2 left-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translate(clamp(118px, 18.5vw, 190px)) rotate(-${angle}deg) translate(-50%, -50%)`,
                  }}
                >
                  <div className="orbit-badge-counter-cw flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-black text-white shadow-lg sm:h-13 sm:w-13">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Centered portal headline with soft dark radial vignette so orbiting icons never hurt legibility */}
          <motion.div
            style={{ y: orbitTitleY, opacity: orbitTitleOpacity }}
            className="absolute z-10 mx-auto max-w-4xl rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,0.94)_42%,rgba(0,0,0,0.6)_72%,transparent_100%)] px-14 py-12 text-center will-change-transform"
          >
            <MaskedHeading
              lines={['Integrates every feature.']}
              accentWords={['every']}
              className="text-5xl sm:text-7xl md:text-[5.25rem]"
            />
            <p className="mx-auto mt-5 max-w-lg text-base text-zinc-400 sm:text-xl">
              Scroll straight through to explore everything packed inside one lightweight offline APK.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==================== SECTION 4: TRUSTED BY EARLY USERS ==================== */}
      <section ref={trustRef} className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col items-center text-center">
          {/* Drifting overlapping circular avatar stack */}
          <motion.div
            style={{ scale: avatarSpread }}
            className="mb-8 flex items-center -space-x-3 will-change-transform"
            aria-label="Early users"
          >
            {AVATAR_STACK.map((user, idx) => (
              <div
                key={user.initials}
                title={user.label}
                className={`flex h-13 w-13 items-center justify-center rounded-full border-2 border-black text-sm font-semibold tracking-tight ${
                  idx === 2
                    ? 'z-10 bg-emerald-500 text-black ring-2 ring-emerald-500/30'
                    : 'bg-black text-zinc-200 ring-1 ring-white/15'
                }`}
              >
                {user.initials}
              </div>
            ))}
          </motion.div>

          <MaskedHeading
            lines={['Trusted by Early Users.']}
            className="text-5xl sm:text-7xl md:text-[5rem]"
          />

          <p className="mt-5 max-w-lg text-base text-zinc-400 sm:text-xl">
            Built for privacy-conscious Android users who want effortless rupee tracking.
          </p>
        </div>

        {/* Calm 3-column dark gradient cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.09] bg-black p-8 transition-colors duration-300 hover:border-emerald-500/35"
            >
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                “{item.quote}”
              </p>
              <div className="mt-7 flex items-center gap-3.5 border-t border-zinc-800/80 pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-black text-sm font-semibold text-emerald-400">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-white">{item.name}</p>
                  <p className="truncate text-sm text-zinc-500">{item.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}
