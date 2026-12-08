import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'

type Props = { heading: string[]; quote: ReactNode; children?: ReactNode; media?: ReactNode }

/**
 * Заголовок слева и тонкий круг с цитатой внутри. Круг «дорисовывается» по мере прокрутки:
 * вниз — растёт, вверх — убывает.
 */
export default function CircleQuote({ heading, quote, children, media }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 40%'] })
  const draw = useSpring(useTransform(scrollYProgress, [0, 1], [0.02, 1]), { stiffness: 90, damping: 24 })

  return (
    <section className="relative px-4 py-16 md:px-[8vw] md:py-24">
      <LineReveal lines={heading} className="text-[26px] md:text-[34px]" />
      <div ref={ref} className="relative mx-auto mt-10 grid aspect-square w-full max-w-[560px] place-items-center md:-mt-6">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="49.6" fill="none" stroke="var(--color-line)" strokeWidth="0.15" />
          <motion.circle
            cx="50"
            cy="50"
            r="49.6"
            fill="none"
            stroke="var(--color-navy)"
            strokeWidth="0.3"
            style={{ pathLength: reduced ? 1 : draw }}
          />
        </svg>
        <Reveal variant="fade" className="relative max-w-[70%] text-center font-display text-[clamp(20px,2.6vw,32px)] font-light leading-snug">
          {quote}
        </Reveal>
      </div>
      {(children || media) && (
        <div className="mt-10 grid items-start gap-8 md:mt-[-60px] md:grid-cols-2 md:gap-[6vw]">
          <Reveal className="prose-text max-w-[480px] md:pt-28">{children}</Reveal>
          {media && <Reveal variant="image">{media}</Reveal>}
        </div>
      )}
    </section>
  )
}
