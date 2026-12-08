import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useScrollLock } from '@/hooks/useScrollLock'

/** Видео на весь экран поверх страницы: Esc или крестик закрывают. */
export default function VideoModal({ src, open, onClose, title }: { src: string; open: boolean; onClose: () => void; title: string }) {
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[60] grid place-items-center bg-navy-deep/95 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.video
            src={src}
            controls
            autoPlay
            playsInline
            className="max-h-[85vh] w-full max-w-[1200px] rounded-xl bg-black"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Закрыть видео"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-green"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
