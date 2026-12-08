import { useRef, type ElementType } from 'react'
import { motion, useInView } from 'motion/react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import { useAlreadyPlayed } from './pageScopeContext'

type Props = {
  /** Строки заголовка — каждая выезжает из-под «маски» по очереди */
  lines: string[]
  as?: ElementType
  className?: string
  delay?: number
}

/** Большой заголовок, строки которого проявляются снизу вверх при первом показе. */
export default function LineReveal({ lines, as: Tag = 'h2', className, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const played = useAlreadyPlayed()
  const show = inView || played

  return (
    <Tag ref={ref} className={cn(className)} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            initial={played ? false : { y: '105%' }}
            animate={show ? { y: '0%' } : undefined}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
