import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'

const KEY = 'baitech:cookies-accepted'

const wasAccepted = () => {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** Плашка согласия на cookie: появляется через секунду после первого захода, пока не нажмут «Принимаю». */
export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (wasAccepted()) return
    const t = window.setTimeout(() => setShow(true), 1200)
    return () => window.clearTimeout(t)
  }, [])

  const accept = () => {
    setShow(false)
    try {
      localStorage.setItem(KEY, '1')
    } catch {
      /* приватный режим — спросим ещё раз в следующий раз */
    }
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="region"
          aria-label="Согласие на cookie"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="fixed inset-x-4 bottom-24 z-40 md:bottom-4 flex flex-col gap-4 rounded-2xl bg-white p-4 text-[11px] leading-relaxed md:p-5 md:text-[12px] shadow-[0_20px_60px_rgba(14,46,91,0.18)] sm:flex-row sm:items-center md:inset-x-auto md:left-[3vw] md:right-[calc(3vw+90px)] md:max-w-[880px]"
        >
          <p className="flex-1">
            Нажимая «Принимаю», вы соглашаетесь на обработку данных с помощью файлов cookie и сервисов
            веб-аналитики. Это помогает нам делать сайт удобнее.
          </p>
          <button
            type="button"
            onClick={accept}
            className="shrink-0 rounded-full bg-navy px-8 py-2.5 font-medium md:py-3 text-white transition-colors hover:bg-green"
          >
            Принимаю
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
