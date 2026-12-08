import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { prefersReducedMotion } from '@/lib/motion'
import { LenisContext } from './lenisContext'

/**
 * Плавная «инерционная» прокрутка всей страницы (Lenis).
 * Скролл остаётся родным, поэтому useScroll из motion и sticky-блоки работают как обычно.
 * Вложенные прокручиваемые блоки (фильтры, меню) крутятся сами по себе.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (prefersReducedMotion()) return
    const instance = new Lenis({
      duration: 1.15,
      autoRaf: true,
      autoToggle: true,
      allowNestedScroll: true,
    })
    // Lenis — внешняя система: создаём после монтирования и отдаём детям через контекст
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance)
    return () => {
      instance.destroy()
      setLenis(null)
    }
  }, [])

  // Новая страница всегда открывается сверху, без «доезжания»
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true })
  }, [pathname, lenis])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}
