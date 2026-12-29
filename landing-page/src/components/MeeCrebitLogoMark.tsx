import { motion } from 'framer-motion'

interface MeeCrebitLogoMarkProps {
  size?: 'sm' | 'md' | 'lg'
  animateEntrance?: boolean
  className?: string
}

const SIZE_MAP = {
  sm: {
    crebit: 'text-[1.45rem] leading-[0.86]',
    mee: 'text-[0.58rem] left-[27%] -top-[0.46em]',
    dot: 'h-[0.17em] w-[0.17em]',
  },
  md: {
    crebit: 'text-[2.2rem] leading-[0.86]',
    mee: 'text-[0.86rem] left-[27%] -top-[0.46em]',
    dot: 'h-[0.17em] w-[0.17em]',
  },
  lg: {
    crebit: 'text-[4.25rem] sm:text-[5.5rem] leading-[0.86]',
    mee: 'text-[1.55rem] sm:text-[2rem] left-[27%] -top-[0.46em]',
    dot: 'h-[0.17em] w-[0.17em]',
  },
}

/**
 * Exact stacked typography replica of the meeCrebit app logo (`mee` floating crisp mint-white
 * directly above `re` in the emerald-teal `Crebit` wordmark) with subtle spring hover & entrance motion.
 */
export function MeeCrebitLogoMark({
  size = 'sm',
  animateEntrance = false,
  className = '',
}: MeeCrebitLogoMarkProps) {
  const s = SIZE_MAP[size]

  return (
    <motion.span
      className={`group relative inline-flex select-none flex-col items-start pt-[0.38em] font-semibold tracking-[-0.04em] ${className}`}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      aria-label="meeCrebit"
    >
      {/* Floating "mee" wordmark above "re" */}
      <motion.span
        className={`pointer-events-none absolute font-semibold tracking-[-0.02em] text-[#E6FBF5] ${s.mee}`}
        initial={animateEntrance ? { y: -14, opacity: 0 } : false}
        animate={animateEntrance ? { y: 0, opacity: 1 } : undefined}
        transition={
          animateEntrance
            ? { duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }
            : undefined
        }
      >
        mee
      </motion.span>

      {/* Main "Crebit" wordmark with emerald-teal tone matching New folder/meeCrebitc.png */}
      <motion.span
        className={`relative inline-flex items-baseline text-[#1F9E84] transition-colors duration-300 group-hover:text-[#10B981] ${s.crebit}`}
        initial={animateEntrance ? { y: 18, opacity: 0 } : false}
        animate={animateEntrance ? { y: 0, opacity: 1 } : undefined}
        transition={
          animateEntrance
            ? { duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
            : undefined
        }
      >
        <span>Crebit</span>
        {/* Signature subtle glowing emerald period dot on hover/lg */}
        <motion.span
          aria-hidden="true"
          className={`ml-[0.06em] inline-block rounded-full bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.7)] ${s.dot}`}
          initial={animateEntrance ? { scale: 0, opacity: 0 } : false}
          animate={animateEntrance ? { scale: [0, 1.35, 1], opacity: 1 } : undefined}
          transition={
            animateEntrance
              ? { duration: 0.55, delay: 0.45, ease: [0.22, 1, 0.36, 1] }
              : undefined
          }
        />
      </motion.span>
    </motion.span>
  )
}
