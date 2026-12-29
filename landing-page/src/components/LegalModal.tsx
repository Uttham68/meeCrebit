import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { LEGAL_DOCS, type LegalDocKey } from '../data/content'

interface LegalModalProps {
  docKey: LegalDocKey | null
  onClose: () => void
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [docKey, onClose])

  const doc = docKey ? LEGAL_DOCS[docKey] : null

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          key="legal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[85vh] w-full max-w-2xl flex-col rounded-3xl border border-white/10 bg-black p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h3
                  id="legal-modal-title"
                  className="text-2xl font-bold tracking-tight text-white"
                >
                  {doc.title}
                  <span className="text-[#10B981]">.</span>
                </h3>
                <p className="mt-1 text-xs text-zinc-500">{doc.updated}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal document"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-zinc-800 bg-black text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 overflow-y-auto pr-2">
              {doc.sections.map((section) => (
                <div key={section.heading}>
                  <h4 className="text-sm font-semibold text-white">{section.heading}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end border-t border-zinc-800 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full bg-white px-6 py-2 text-xs font-semibold text-black transition-colors hover:bg-zinc-200"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
