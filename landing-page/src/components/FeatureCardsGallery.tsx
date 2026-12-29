import { motion } from 'framer-motion'
import { FEATURE_CARDS } from '../data/content'
import { MaskedHeading } from './MaskedHeading'

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function FeatureCardsGallery() {
  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="flex flex-col items-center text-center">
        <span className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Inside the App
        </span>
        <MaskedHeading
          lines={['Every feature, crafted.']}
          accentWords={['crafted']}
          className="text-4xl sm:text-6xl md:text-[4.5rem]"
        />
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-xl">
          Real screens from meeCrebit — no mock renders, no fake data promises, just fast offline utility built for everyday rupee tracking.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURE_CARDS.map((card, idx) => (
          <motion.article
            key={card.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.6, delay: (idx % 3) * 0.08, ease: REVEAL_EASE }}
            className="group flex flex-col overflow-hidden rounded-3xl border border-white/[0.1] bg-black transition-colors duration-300 hover:border-emerald-500/40"
          >
            {/* Unfiltered high-clarity real screenshot preview */}
            <div className="relative overflow-hidden border-b border-white/[0.06] bg-black px-5 pt-5">
              <div className="mx-auto max-w-[260px] overflow-hidden rounded-t-[26px] border border-b-0 border-white/15 bg-black p-[4px] pb-0 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  className="block aspect-[1080/1400] w-full rounded-t-[22px] object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col p-7">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-400">
                {card.badge}
              </span>
              <h3 className="mt-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {card.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-zinc-400">
                {card.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
