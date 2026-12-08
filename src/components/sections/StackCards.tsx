import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

type Props = { children: ReactNode[] }

/**
 * Карточки во весь экран, которые «складываются в стопку» при прокрутке:
 * каждая прилипает к верху, а следующая наезжает на неё, пока предыдущая уменьшается и темнеет.
 */
export default function StackCards({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const n = children.length
  return (
    <div ref={ref} className="relative">
      {children.map((child, i) => (
        <Card key={i} i={i} n={n} progress={scrollYProgress}>
          {child}
        </Card>
      ))}
    </div>
  )
}

function Card({ i, n, progress, children }: { i: number; n: number; progress: MotionValue<number>; children: ReactNode }) {
  // Пока карточка i лежит наверху, следующая въезжает: от i/n до (i+1)/n прогресса
  const start = i / n
  const end = (i + 1) / n
  const scale = useTransform(progress, [start, end], [1, i === n - 1 ? 1 : 0.9])
  const dim = useTransform(progress, [start, end], [0, i === n - 1 ? 0 : 0.5])
  return (
    <div className="sticky top-[60px] h-[calc(100svh-60px)] px-4 pb-4 md:px-[3vw] md:pb-[3vw]">
      <motion.div style={{ scale }} className="relative h-full origin-top overflow-hidden rounded-tr-[clamp(40px,7vw,110px)]">
        {children}
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-navy-deep" />
      </motion.div>
    </div>
  )
}
