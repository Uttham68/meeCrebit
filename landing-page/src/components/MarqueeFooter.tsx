import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Download, Mail, ShieldAlert, ShieldCheck } from 'lucide-react'
import {
  APK_CONFIG,
  DEVELOPER_INFO,
  INSTALL_STEPS,
  SCREENSHOTS,
  type LegalDocKey,
} from '../data/content'
import { MaskedHeading } from './MaskedHeading'
import { MeeCrebitLogoMark } from './MeeCrebitLogoMark'

interface MarqueeFooterProps {
  onOpenDownload: () => void
  onOpenLegal: (key: LegalDocKey) => void
  onNavigate?: (href: string) => void
}

const MARQUEE_ITEMS = Array.from({ length: 8 }, (_, i) => i)
const SPRING_CFG = { stiffness: 200, damping: 34, mass: 0.9 }

export function MarqueeFooter({
  onOpenDownload,
  onOpenLegal,
  onNavigate,
}: MarqueeFooterProps) {
  const ctaRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: ctaRaw } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  })
  const cta = useSpring(ctaRaw, SPRING_CFG)
  const leftPhoneX = useTransform(cta, [0.1, 0.7], [36, -36])
  const rightPhoneX = useTransform(cta, [0.1, 0.7], [-36, 36])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <footer className="relative overflow-hidden bg-black pt-16 sm:pt-24">
      {/* Bottom Download CTA with 3-Phone Fan dissolving seamlessly into black */}
      <section
        id="download"
        ref={ctaRef}
        className="relative mx-auto flex max-w-5xl flex-col items-center px-5 pb-16 text-center sm:px-8"
      >
        {/* Horizon emerald glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#22ff88]/30 via-[#10b981]/20 to-white/5 blur-[120px]"
        />

        {/* Orbit-style 3-Phone Fan using user's uploaded images (2, 1, 3) — 100% native sharpness */}
        <div className="mask-fade-phones relative mb-4 flex h-[280px] w-full max-w-3xl items-start justify-center sm:h-[385px]">
          <motion.div
            style={{ x: leftPhoneX }}
            className="absolute top-6 left-1/2 w-[190px] -translate-x-[128%] -rotate-[22deg] rounded-[28px] border border-white/12 bg-black p-1 shadow-2xl sm:w-[245px]"
          >
            <img
              src={SCREENSHOTS.offlineFirst.src}
              alt={SCREENSHOTS.offlineFirst.alt}
              width={1205}
              height={2531}
              decoding="sync"
              loading="lazy"
              className="aspect-[1205/2531] w-full rounded-[24px] object-cover object-top"
            />
          </motion.div>

          <div className="relative z-10 w-[215px] rounded-[30px] border border-white/15 bg-black p-1 shadow-2xl sm:w-[275px]">
            <img
              src={SCREENSHOTS.hero.src}
              alt={SCREENSHOTS.hero.alt}
              width={1205}
              height={2531}
              decoding="sync"
              loading="lazy"
              className="aspect-[1205/2531] w-full rounded-[26px] object-cover object-top"
            />
          </div>

          <motion.div
            style={{ x: rightPhoneX }}
            className="absolute top-6 left-1/2 w-[190px] translate-x-[28%] rotate-[22deg] rounded-[28px] border border-white/12 bg-black p-1 shadow-2xl sm:w-[245px]"
          >
            <img
              src={SCREENSHOTS.smartBudgets.src}
              alt={SCREENSHOTS.smartBudgets.alt}
              width={1205}
              height={2531}
              decoding="sync"
              loading="lazy"
              className="aspect-[1205/2531] w-full rounded-[24px] object-cover object-top"
            />
          </motion.div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium tracking-tight text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Direct Signed APK · {APK_CONFIG.version}
          </span>

          <MaskedHeading
            lines={['Get the App.']}
            className="text-6xl sm:text-8xl"
          />

          <p className="mt-5 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            Direct Android APK. 100% offline, zero accounts, zero internet permission.
          </p>

          <div className="mt-9 flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={onOpenDownload}
              className="cta-glow-ring group cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white px-9 py-4 text-base font-semibold tracking-tight text-black sm:text-lg">
                <Download className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5" />
                Download APK ({APK_CONFIG.version})
              </span>
            </button>

            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400/90">
              <ShieldAlert className="h-4 w-4" />
              Turn off Google Play Protect temporarily before installing the APK.
            </p>
          </div>
        </div>
      </section>

      {/* Support & 4-Step Direct APK Install Guide (includes Play Protect) */}
      <section id="support" className="mx-auto mt-12 max-w-5xl px-5 sm:px-8">
        <div className="rounded-3xl border border-white/[0.09] bg-black p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                Support & How to Install
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Up and running in 30 seconds<span className="text-[#10B981]">.</span>
              </h3>
            </div>
            <a
              href={`mailto:${APK_CONFIG.supportEmail}`}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-700 bg-black px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-emerald-400" />
              {APK_CONFIG.supportEmail}
            </a>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INSTALL_STEPS.map((item, idx) => (
              <div key={item.step} className="space-y-2">
                <span
                  className={`inline-block text-xs font-bold tracking-wider ${
                    idx === 0 ? 'text-amber-400' : 'text-emerald-400'
                  }`}
                >
                  {item.step}
                </span>
                <h4 className="text-base font-semibold tracking-tight text-white">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* True pitch-black OLED footer surface */}
      <div className="mt-20 border-t border-white/[0.06] bg-black">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-5 py-10 text-sm md:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <MeeCrebitLogoMark size="sm" />
            <span className="text-xs text-zinc-500">
              Track Every Rupee. Private by architecture.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-400">
            <a
              href="#features"
              onClick={(e) => handleNav(e, '#features')}
              className="transition-colors hover:text-white"
            >
              Features
            </a>
            <a
              href="#download"
              onClick={(e) => handleNav(e, '#download')}
              className="transition-colors hover:text-white"
            >
              Download
            </a>
            <a
              href="#support"
              onClick={(e) => handleNav(e, '#support')}
              className="transition-colors hover:text-white"
            >
              Support
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Terms & Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Copyright & Disclaimers
            </button>
          </div>

          <p className="text-center text-xs text-zinc-500 md:text-right">
            © 2026 meeCrebit · Developed by{' '}
            <a
              href={DEVELOPER_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-400 underline-offset-4 transition-colors hover:text-emerald-300 hover:underline"
            >
              {DEVELOPER_INFO.name}
            </a>
          </p>
        </div>

        <p className="mx-auto max-w-4xl px-5 pb-6 text-center text-[11px] leading-relaxed text-zinc-600">
          Disclaimer: meeCrebit is an independent offline expense tracker and is not affiliated with any bank, NPCI, UPI provider, or Google LLC. Bank & brand names are used solely for compatibility. Budgeting calculations are informational aids and not financial advice.
        </p>

        {/* Seamless Infinite Horizontal Marquee */}
        <div
          className="relative overflow-hidden border-t border-white/[0.04] py-6 sm:py-8"
          aria-hidden="true"
        >
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="mx-5 inline-flex items-center text-5xl font-bold tracking-tighter text-white/[0.12] sm:mx-8 sm:text-7xl md:text-8xl"
                  >
                    meeCrebit<span className="text-[#10B981]">.</span>
                    <span className="ml-5 text-white/[0.08] sm:ml-8">—</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
