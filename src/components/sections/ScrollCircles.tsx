import { useEffect, useRef, type ReactNode } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/**
 * Блок «круги сходятся»: один экран, анимация сама проигрывается за ~4 секунды,
 * когда блок появляется на экране (раньше она растягивалась на три экрана прокрутки).
 * Шкала времени p: 0 → 1.
 *   0.00–0.15  рисуется первый круг
 *   0.15–0.35  второй круг
 *   0.35–0.55  третий выезжает справа
 *   0.55–0.75  круги сходятся, вокруг рисуется большой круг, внутри — слова
 *   0.75–1.00  слово становится огромным слева, справа появляется текст
 */

const K = [0, 0.15, 0.35, 0.55, 0.75, 1]
const R = 120

type RingProps = {
  p: MotionValue<number>
  xs: number[]
  ys: number[]
  draw: [number, number]
  label: string
}

function Ring({ p, xs, ys, draw, label }: RingProps) {
  const x = useTransform(p, K, xs)
  const y = useTransform(p, K, ys)
  const length = useTransform(p, draw, [0, 1])
  const opacity = useTransform(p, [draw[0], draw[0] + 0.02], [0, 1])
  const labelOpacity = useTransform(p, [draw[0] + 0.06, draw[1], 0.62, 0.7], [0, 1, 1, 0.3])

  return (
    <motion.g style={{ x, y, opacity }}>
      <motion.circle r={R} fill="none" stroke="var(--color-navy)" strokeOpacity={0.55} strokeWidth={1.2} transform="rotate(-90)" style={{ pathLength: length }} />
      <motion.text y={-R * 0.42} textAnchor="middle" fontSize={17} letterSpacing={1.5} fill="var(--color-navy)" style={{ opacity: labelOpacity }}>
        {label}
      </motion.text>
    </motion.g>
  )
}

function Word({ p, x, y, children }: { p: MotionValue<number>; x: number; y: number; children: string }) {
  const opacity = useTransform(p, [0.62, 0.72, 0.84, 0.9], [0, 1, 1, 0])
  return (
    <motion.text x={x} y={y} textAnchor="middle" fontSize={14} letterSpacing={1.2} fill="var(--color-muted)" style={{ opacity }}>
      {children}
    </motion.text>
  )
}

type Props = {
  /** Подписи трёх кругов */
  rings: [string, string, string]
  /** Слова в пересечениях */
  words: [string, string, string]
  /** Главное слово, которое «рождается» */
  word: string
  /** Текст справа в финале */
  children: ReactNode
  id?: string
}

export default function ScrollCircles({ rings, words, word, children, id }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const p = useMotionValue(reduced ? 1 : 0)
  const inView = useInView(ref, { once: true, amount: 0.45 })
  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(p, 1, { duration: 4.2, ease: [0.45, 0, 0.25, 1] })
    return () => controls.stop()
  }, [inView, reduced, p])
  // На телефоне «приближаем» схему: показываем только середину, третий круг въезжает из-за края
  const wide = useMediaQuery('(min-width: 768px)')
  // Слово слева и текст справа рядом помещаются только от 1024px, иначе — слово сверху, текст снизу
  const side = useMediaQuery('(min-width: 1024px)')

  const outer = useTransform(p, [0.55, 0.75], [0, 1])
  const centerWord = useTransform(p, [0.66, 0.76, 0.82, 0.9], [0, 1, 1, 0])
  const centerScale = useTransform(p, [0.66, 0.78], [0.6, 1])
  const diagramX = useTransform(p, [0.78, 1], ['0%', side ? '-24%' : '0%'])
  const diagramOpacity = useTransform(p, [0.8, 1], [1, side ? 0.12 : 0.08])
  const bigOpacity = useTransform(p, [0.84, 0.94], [0, 1])
  const bigX = useTransform(p, [0.84, 1], ['22%', '0%'])
  const textOpacity = useTransform(p, [0.9, 1], [0, 1])
  const textY = useTransform(p, [0.9, 1], [30, 0])

  return (
    <section ref={ref} id={id} data-section={id} className="relative scroll-mt-[130px]">
      <div className="relative h-[calc(100svh-60px)] min-h-[620px] max-h-[900px] overflow-hidden">
        <motion.div className="absolute inset-0 grid place-items-center" style={{ x: diagramX, opacity: diagramOpacity }}>
          <svg viewBox={wide ? '0 0 1000 660' : '250 90 500 500'} className="h-full max-h-[720px] w-full" aria-hidden="true" fontFamily="var(--font-display)">
            <Ring p={p} label={rings[0]} draw={[0, 0.15]} xs={[500, 500, 430, 430, 500, 500]} ys={[330, 330, 280, 280, 270, 270]} />
            <Ring p={p} label={rings[1]} draw={[0.15, 0.35]} xs={[430, 430, 430, 430, 440, 440]} ys={[420, 420, 420, 420, 375, 375]} />
            <Ring p={p} label={rings[2]} draw={[0.35, 0.55]} xs={[860, 860, 860, 690, 560, 560]} ys={[360, 360, 360, 360, 375, 375]} />
            <Word p={p} x={430} y={318}>{words[0]}</Word>
            <Word p={p} x={572} y={318}>{words[1]}</Word>
            <Word p={p} x={500} y={432}>{words[2]}</Word>
            <motion.circle cx={500} cy={340} r={228} fill="none" stroke="var(--color-navy)" strokeWidth={1.4} transform="rotate(-90 500 340)" style={{ pathLength: outer }} />
            <motion.text
              x={500}
              y={360}
              textAnchor="middle"
              fontSize={52}
              fontWeight={300}
              fill="var(--color-navy)"
              style={{ opacity: centerWord, scale: centerScale }}
            >
              {word}
            </motion.text>
          </svg>
        </motion.div>

        <motion.p
          aria-hidden={!reduced}
          className="absolute inset-x-4 top-[12%] font-display text-[clamp(44px,8vw,128px)] font-light uppercase leading-none md:inset-x-[6vw] lg:left-[3vw] lg:right-auto lg:top-1/2 lg:-translate-y-1/2"
          style={{ opacity: bigOpacity, x: bigX }}
        >
          {word}
        </motion.p>

        <motion.div
          className="prose-text absolute inset-x-4 bottom-6 md:inset-x-[6vw] md:bottom-[10%] md:max-w-[560px] lg:inset-x-auto lg:bottom-auto lg:right-[6vw] lg:top-1/2 lg:max-w-[420px] lg:-translate-y-1/2"
          style={{ opacity: textOpacity, y: textY }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
