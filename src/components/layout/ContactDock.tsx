import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, MessageCircle, Phone, PhoneCall, Send, type LucideIcon } from 'lucide-react'
import { COMPANY } from '@/constants'
import { useLeadModal } from '@/components/forms/leadModalContext'

type Channel = { label: string; href?: string; Icon: LucideIcon; external?: boolean }

const CHANNELS: Channel[] = [
  { label: 'Telegram', href: COMPANY.telegram, Icon: Send, external: true },
  { label: 'WhatsApp', href: COMPANY.whatsapp, Icon: MessageCircle, external: true },
  { label: 'Позвонить', href: COMPANY.phoneHref, Icon: Phone },
  { label: 'Заказать звонок', Icon: PhoneCall },
]

/**
 * Плавающая кнопка связи. В закрытом виде иконка по очереди показывает каналы,
 * по клику раскрывается столбик: Telegram, WhatsApp, звонок, обратный звонок.
 */
export default function ContactDock() {
  const [open, setOpen] = useState(false)
  const [tick, setTick] = useState(0)
  const reduced = useReducedMotion()
  const openLead = useLeadModal()

  // Смена иконки раз в 2,5 секунды, пока столбик закрыт
  useEffect(() => {
    if (open || reduced) return
    const t = window.setInterval(() => setTick((n) => n + 1), 2500)
    return () => window.clearInterval(t)
  }, [open, reduced])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const Current = CHANNELS[tick % CHANNELS.length].Icon

  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col items-center gap-3 md:bottom-6 md:right-[3vw]">
      <AnimatePresence>
        {open && (
          <motion.ul
            id="contact-dock"
            className="flex flex-col items-center gap-3"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{ visible: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }, hidden: {} }}
          >
            {CHANNELS.map(({ label, href, Icon, external }) => (
              <motion.li
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 16, scale: 0.6 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 24 } },
                }}
              >
                <a
                  href={href ?? '#'}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  onClick={(e) => {
                    setOpen(false)
                    if (!href) {
                      e.preventDefault()
                      openLead()
                    }
                  }}
                  aria-label={label}
                  title={label}
                  className="group relative grid h-[52px] w-[52px] place-items-center rounded-full bg-navy text-white shadow-lg transition-colors hover:bg-green"
                >
                  <Icon size={20} strokeWidth={1.6} />
                  <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[12px] text-navy opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    {label}
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="contact-dock"
        aria-label={open ? 'Скрыть способы связи' : 'Связаться с нами'}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 16 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative grid h-[60px] w-[60px] place-items-center rounded-full bg-navy text-white shadow-[0_10px_30px_rgba(14,46,91,0.35)] ring-[10px] ring-navy/10 transition-colors hover:bg-green"
      >
        {!reduced && !open && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-navy"
            animate={{ scale: [1, 1.55], opacity: [0.4, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: 2.5 }}
          />
        )}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={open ? 'close' : tick % CHANNELS.length}
            initial={{ opacity: 0, rotate: -40, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 40, scale: 0.6 }}
            transition={{ duration: 0.35 }}
            className="relative grid"
          >
            {open ? <ChevronDown size={26} strokeWidth={1.5} /> : <Current size={24} strokeWidth={1.5} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
