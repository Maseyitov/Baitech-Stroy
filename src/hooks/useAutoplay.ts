import { useEffect, useState, type RefObject } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

/**
 * Можно ли сейчас листать слайдер автоматически:
 * блок на экране, курсор не над ним, вкладка открыта, нет «уменьшить движение».
 */
export function useAutoplay(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const inView = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  return {
    running: enabled && inView && !hovered && visible && !reduced,
    hoverProps: { onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false) },
  }
}
