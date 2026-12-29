import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface MaskedHeadingProps {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  immediate?: boolean
  stagger?: number
  accentWords?: string[]
}

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

function renderStyledLine(line: string, accentWords: string[] = []) {
  const accentSet = new Set(accentWords.map((w) => w.toLowerCase()))
  // Preserve spaces and periods so descenders and trailing dots style cleanly
  const tokens = line.split(/(\s+|\.)/g)
  return tokens.map((token, idx) => {
    if (token === '.') {
      return (
        <span key={idx} className="text-[#10B981]">
          .
        </span>
      )
    }
    if (accentSet.has(token.toLowerCase())) {
      return (
        <span key={idx} className="text-emerald-gradient">
          {token}
        </span>
      )
    }
    return <span key={idx}>{token}</span>
  })
}

export function MaskedHeading({
  lines,
  as = 'h2',
  className = '',
  immediate = false,
  stagger = 0.09,
  accentWords = [],
}: MaskedHeadingProps) {
  const Tag = as
  const headingRef = useRef<HTMLHeadingElement>(null)
  const inView = useInView(headingRef, { once: true, amount: 0.3 })
  const isVisible = immediate || inView

  return (
    <Tag
      ref={headingRef}
      className={`font-bold tracking-tighter leading-[1.08] text-white ${className}`}
    >
      {lines.map((line, index) => (
        // Generous bottom padding guarantees descenders (y, g, p, q) never clip inside the mask
        <span
          key={`${line}-${index}`}
          className="block overflow-hidden pb-[0.22em] -mb-[0.14em]"
        >
          <motion.span
            className="block will-change-transform"
            initial={{ y: '105%', opacity: 0.001 }}
            animate={isVisible ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0.001 }}
            transition={{
              duration: 0.72,
              delay: index * stagger,
              ease: REVEAL_EASE,
            }}
          >
            {renderStyledLine(line, accentWords)}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
