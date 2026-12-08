import { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { MoveHorizontal } from 'lucide-react'
import { cn } from '@/lib/cn'
import { prefersReducedMotion } from '@/lib/motion'

type Props = { src: string; caption?: string; className?: string }

/**
 * «Вид из окна»: широкое фото, которое можно крутить мышью или пальцем.
 * Пока никто не трогает — медленно плывёт само. Картинка повторяется по кругу, поэтому края не видны.
 */
export default function Panorama({ src, caption, className }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const bg = useTransform(x, (v) => `${v}px 50%`)
  const [dragging, setDragging] = useState(false)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (dragging || prefersReducedMotion()) return
    // Бесконечный дрейф влево от текущей позиции
    const controls = animate(x, x.get() - 4000, { duration: 160, ease: 'linear', repeat: Infinity, repeatType: 'loop' })
    return () => controls.stop()
  }, [dragging, x])

  const onPointerDown = (e: React.PointerEvent) => {
    const start = e.clientX
    const from = x.get()
    setDragging(true)
    setTouched(true)
    ;(e.target as Element).setPointerCapture(e.pointerId)
    const move = (ev: PointerEvent) => x.set(from + (ev.clientX - start) * 1.4)
    const up = () => {
      setDragging(false)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  return (
    <figure className={cn('relative overflow-hidden bg-navy', className)}>
      <motion.div
        ref={box}
        role="img"
        aria-label={caption ?? 'Панорама вида из окна'}
        onPointerDown={onPointerDown}
        style={{ backgroundImage: `url(${src})`, backgroundPosition: bg }}
        className={cn('absolute inset-0 touch-pan-y bg-auto bg-repeat-x [background-size:auto_100%]', dragging ? 'cursor-grabbing' : 'cursor-grab')}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
      <motion.span
        animate={{ opacity: touched ? 0 : 1 }}
        className="pointer-events-none absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-[12px] backdrop-blur"
      >
        <MoveHorizontal size={15} /> Потяните, чтобы осмотреться
      </motion.span>
      {caption && <figcaption className="absolute bottom-4 left-4 text-[12px] text-white">{caption}</figcaption>}
    </figure>
  )
}
