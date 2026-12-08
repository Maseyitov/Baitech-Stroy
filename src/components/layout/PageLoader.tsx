import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'

const WORD = 'BAITECH'

/**
 * Заставка, как у Sminex: чёрный экран, по центру логотип собирается в 3D —
 * буквы переворачиваются из глубины, рисуется значок дома, затем экран уезжает вверх.
 * Показывается при первом заходе на сайт и при каждом переходе между страницами
 * (смена фильтров в адресе — ?project=… — не считается переходом).
 */
export default function PageLoader() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const [run, setRun] = useState(0)
  const [lastPath, setLastPath] = useState(pathname)
  const [firstDone, setFirstDone] = useState(false)

  // Новый адрес — снова закрываем экран (повторный редирект, пока заставка видна, не перезапускает её)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    if (!visible) {
      setVisible(true)
      setRun((r) => r + 1)
    }
  }

  useEffect(() => {
    if (!visible) return
    const t = window.setTimeout(
      () => {
        setFirstDone(true)
        setVisible(false)
      },
      firstDone ? 1150 : 1900,
    )
    return () => window.clearTimeout(t)
  }, [visible, run, firstDone])

  if (reduced) return null
  const k = firstDone ? 0.6 : 1

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={run}
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[#05070c] text-white"
        >
          <motion.div
            className="flex flex-col items-center"
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            style={{ perspective: 900 }}
          >
            {/* Значок дома рисуется линией */}
            <svg width="56" height="56" viewBox="0 0 30 30" fill="none" className="mb-6">
              <motion.path
                d="M3 27V13L15 3l12 10v14"
                stroke="currentColor"
                strokeWidth="1.1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9 * k, ease: 'easeInOut' }}
              />
              <motion.path
                d="M10 27V17h10v10"
                stroke="currentColor"
                strokeWidth="1.1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7 * k, delay: 0.25 * k, ease: 'easeInOut' }}
              />
              <motion.path
                d="M3 27h24"
                stroke="var(--color-green)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 * k, delay: 0.5 * k, ease: EASE_OUT }}
              />
            </svg>

            {/* Буквы переворачиваются из глубины, вся надпись слегка поворачивается в 3D */}
            <motion.p
              initial={{ rotateY: -28, rotateX: 18 }}
              animate={{ rotateY: 0, rotateX: 0 }}
              transition={{ duration: 1.6 * k, ease: EASE_OUT }}
              className="flex font-display text-[clamp(48px,9vw,120px)] font-light leading-none tracking-[0.12em]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {WORD.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ rotateX: -95, y: '35%', opacity: 0, z: -120 }}
                  animate={{ rotateX: 0, y: '0%', opacity: 1, z: 0 }}
                  transition={{ duration: 0.9 * k, delay: (0.15 + i * 0.07) * k, ease: EASE_OUT }}
                  style={{ transformOrigin: '50% 100% -20px', textShadow: '0 18px 40px rgba(0,166,81,0.18)' }}
                >
                  {ch}
                </motion.span>
              ))}
            </motion.p>

            <motion.div
              className="mt-5 h-px bg-green"
              initial={{ width: 0 }}
              animate={{ width: 'min(52vw, 420px)' }}
              transition={{ duration: 0.9 * k, delay: 0.55 * k, ease: EASE_OUT }}
            />
            <motion.p
              className="mt-4 text-[11px] uppercase tracking-[0.5em] text-white/70"
              initial={{ opacity: 0, letterSpacing: '0.9em' }}
              animate={{ opacity: 1, letterSpacing: '0.5em' }}
              transition={{ duration: 1 * k, delay: 0.75 * k, ease: EASE_OUT }}
            >
              Строительная компания
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
