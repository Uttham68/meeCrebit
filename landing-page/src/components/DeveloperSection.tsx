import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, HeartHandshake } from 'lucide-react'
import { DEVELOPER_INFO } from '../data/content'
import { MaskedHeading } from './MaskedHeading'

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function DeveloperSection() {
  return (
    <section
      id="developer"
      className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: REVEAL_EASE }}
        className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-black p-8 sm:p-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-[100px]"
        />

        <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
              <Code2 className="h-4 w-4" />
              About the Developer
            </span>

            <MaskedHeading
              lines={[`Developed by ${DEVELOPER_INFO.name}.`]}
              className="mt-3 text-3xl sm:text-5xl"
            />

            <p className="mt-2 text-sm font-medium text-zinc-400 sm:text-base">
              {DEVELOPER_INFO.role}
            </p>

            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {DEVELOPER_INFO.bio}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {DEVELOPER_INFO.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-black px-3.5 py-1.5 text-xs font-medium text-zinc-300 sm:text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-3">
            <a
              href={DEVELOPER_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-glow-ring inline-flex w-fit"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black sm:text-base">
                Visit Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            <div className="flex items-center justify-center gap-2 rounded-full border border-emerald-500/25 bg-black px-5 py-2.5 text-xs font-medium text-emerald-400 sm:text-sm">
              <HeartHandshake className="h-4 w-4" />
              <span>UPI: {DEVELOPER_INFO.upiId}</span>
            </div>

            <a
              href={DEVELOPER_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center text-xs text-zinc-500 transition-colors hover:text-zinc-300"
            >
              {DEVELOPER_INFO.portfolioLabel}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
