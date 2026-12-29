import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ShieldAlert, X } from 'lucide-react'
import { APK_CONFIG, PLAY_PROTECT_STEPS } from '../data/content'

interface DownloadPlayProtectModalProps {
  open: boolean
  onClose: () => void
}

export function DownloadPlayProtectModal({ open, onClose }: DownloadPlayProtectModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="play-protect-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="play-protect-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/10 bg-black p-6 shadow-2xl sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close download guide"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-800 bg-black text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-400">
              <ShieldAlert className="h-3.5 w-3.5" />
              Important Before Installing
            </div>

            <h3
              id="play-protect-modal-title"
              className="text-2xl font-bold tracking-tight text-white"
            >
              Turn Off Play Protect to Install<span className="text-[#10B981]">.</span>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Because <span className="font-medium text-white">meeCrebit</span> is installed directly from our website (not Google Play Store), Google Play Protect will block the APK unless you temporarily pause it first.
            </p>

            <div className="mt-5 space-y-3 rounded-2xl border border-zinc-800/80 bg-black/70 p-4">
              {PLAY_PROTECT_STEPS.map((item) => (
                <div key={item.step} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-[11px] font-bold text-emerald-400">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs leading-relaxed text-zinc-400">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-zinc-500">
              100% offline • Zero internet permission • Signed APK ({APK_CONFIG.version}, {APK_CONFIG.minAndroid})
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={APK_CONFIG.downloadUrl}
                download={APK_CONFIG.fileName}
                className="cta-glow-ring flex-1 text-center"
              >
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
                  <Download className="h-4 w-4" />
                  Continue & Download APK
                </span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-zinc-800 px-5 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
