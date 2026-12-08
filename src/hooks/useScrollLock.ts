import { useEffect } from 'react'

// Сколько окон сейчас просят заблокировать прокрутку (меню + видео поверх, например)
let locks = 0

/**
 * Блокирует прокрутку страницы, пока открыто окно/меню.
 * Ставим overflow на <html>: Lenis (autoToggle) это видит и сам останавливает плавную прокрутку.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    if (locks++ === 0) root.style.overflow = 'hidden'
    return () => {
      if (--locks === 0) root.style.overflow = ''
    }
  }, [active])
}
