import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import type { LegalDocKey } from './data/content'
import { DeveloperSection } from './components/DeveloperSection'
import { DownloadPlayProtectModal } from './components/DownloadPlayProtectModal'
import { FeatureCardsGallery } from './components/FeatureCardsGallery'
import { LaunchIntroOverlay } from './components/LaunchIntroOverlay'
import { LegalModal } from './components/LegalModal'
import { MarqueeFooter } from './components/MarqueeFooter'
import { Navbar } from './components/Navbar'
import { OrbitMidSections } from './components/OrbitMidSections'
import { OrbitScrollShowcase } from './components/OrbitScrollShowcase'

export function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const [introDone, setIntroDone] = useState(false)
  const [downloadModalOpen, setDownloadModalOpen] = useState(false)
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null)

  // Global Lenis smooth scroll inertia matching Orbit's velvety feel
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleNavigate = useCallback((href: string) => {
    if (href === '#top' || href === '#') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    const target = document.querySelector<HTMLElement>(href)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.1 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true)
  }, [])

  return (
    <div id="top" className="min-h-screen bg-black text-white">
      <LaunchIntroOverlay onComplete={handleIntroComplete} />

      <Navbar
        onOpenDownload={() => setDownloadModalOpen(true)}
        onNavigate={handleNavigate}
      />

      <main className="relative bg-black">
        {/* Unified 4-Act Orbit Sticky Scroll Choreography (Hero + Uploaded Images 1–4) */}
        <OrbitScrollShowcase
          introDone={introDone}
          onOpenDownload={() => setDownloadModalOpen(true)}
        />

        {/* Comparison Fan, Concentric Orbit Portal Zoom-Through & Early Users */}
        <OrbitMidSections />

        {/* Real App Feature Cards Gallery */}
        <FeatureCardsGallery />

        {/* About Developer — Uttham & Portfolio */}
        <DeveloperSection />
      </main>

      {/* 3-Phone Fan CTA, Play Protect Install Guide, Legal Links & Marquee Footer */}
      <MarqueeFooter
        onOpenDownload={() => setDownloadModalOpen(true)}
        onOpenLegal={(key) => setActiveLegalDoc(key)}
        onNavigate={handleNavigate}
      />

      <DownloadPlayProtectModal
        open={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />

      <LegalModal
        docKey={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  )
}

export default App
