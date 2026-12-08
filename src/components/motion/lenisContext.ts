import { createContext, useContext } from 'react'
import type Lenis from 'lenis'

export const LenisContext = createContext<Lenis | null>(null)

/** Экземпляр плавной прокрутки (null, если включено «уменьшить движение») */
export const useLenis = () => useContext(LenisContext)

/** Плавно прокрутить к элементу / позиции, учитывая шапку. Без Lenis — обычный scrollTo. */
export function scrollToTarget(lenis: Lenis | null, target: string | HTMLElement | number, offset = 0) {
  if (lenis) {
    // Lenis сам учитывает scroll-margin-top у блока — не добавляем отступ второй раз
    const node = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
    const margin = node && typeof node !== 'number' ? parseFloat(getComputedStyle(node).scrollMarginTop) || 0 : 0
    lenis.scrollTo(target, { offset: offset + margin, duration: 1.2 })
    return
  }
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  const top = typeof el === 'number' ? el : el ? el.getBoundingClientRect().top + window.scrollY : 0
  window.scrollTo({ top: top + offset, behavior: 'smooth' })
}
