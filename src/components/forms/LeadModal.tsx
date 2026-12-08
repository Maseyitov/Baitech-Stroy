import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { EASE_OUT } from '@/lib/motion'
import { useScrollLock } from '@/hooks/useScrollLock'
import { LeadModalContext, type LeadRequest } from './leadModalContext'

// Форма (react-hook-form + zod) нужна только когда окно открыли
const LeadForm = lazy(() => import('./LeadForm'))

const DEFAULT: LeadRequest = { title: 'Заказать звонок', text: 'Оставьте номер — менеджер перезвонит и ответит на все вопросы.' }

/** Одно окно заявки на весь сайт. Открывается через useLeadModal(). */
export default function LeadModalProvider({ children }: { children: ReactNode }) {
  const [req, setReq] = useState<LeadRequest | null>(null)
  const open = useCallback((r?: Partial<LeadRequest>) => setReq({ ...DEFAULT, ...r }), [])
  const close = () => setReq(null)
  useScrollLock(!!req)

  useEffect(() => {
    if (!req) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setReq(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [req])

  return (
    <LeadModalContext.Provider value={open}>
      {children}
      {createPortal(
        <AnimatePresence>
          {req && (
            <motion.div className="fixed inset-0 z-[70] flex justify-end bg-navy-deep/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={req.title}
                className="flex h-full w-full max-w-[520px] flex-col overflow-y-auto bg-white px-6 py-8 md:px-12 md:py-14"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                onClick={(e) => e.stopPropagation()}
              >
                <button type="button" onClick={close} aria-label="Закрыть" className="self-end rounded-full p-2 hover:text-green">
                  <X size={24} strokeWidth={1.25} />
                </button>
                <h2 className="mt-6 text-[28px] md:text-[34px]">{req.title}</h2>
                {req.subject && <p className="mt-2 text-[13px] text-blue">{req.subject}</p>}
                {req.text && <p className="mt-4 text-[13px] leading-relaxed text-muted">{req.text}</p>}
                <Suspense fallback={<div className="mt-8 h-[300px]" />}>
                  <LeadForm subject={req.subject ?? req.title} className="mt-8" withComment />
                </Suspense>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </LeadModalContext.Provider>
  )
}
