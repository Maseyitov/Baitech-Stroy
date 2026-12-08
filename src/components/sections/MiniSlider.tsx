import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import { useAutoplay } from '@/hooks/useAutoplay'
import Photo from '@/components/ui/Photo'
import SlideCounter from './SlideCounter'

export type MediaSlide = { src?: string; caption: string }

type Props = {
  slides: MediaSlide[]
  /** Какой угол сильно скруглён — как у Sminex: у фото «срезан» один угол */
  corner?: 'tl' | 'tr' | 'bl' | 'br'
  /** Полупрозрачный круг с надписью поверх фото («Спорт», «Детям»...) */
  badge?: string
  /** Интервал автопрокрутки, мс. Вокруг стрелки «вперёд» бежит круг-таймер */
  autoplay?: number
  className?: string
}

const CORNERS = {
  tl: 'rounded-tl-[clamp(40px,7vw,110px)]',
  tr: 'rounded-tr-[clamp(40px,7vw,110px)]',
  bl: 'rounded-bl-[clamp(40px,7vw,110px)]',
  br: 'rounded-br-[clamp(40px,7vw,110px)]',
}

/** Фото-слайдер для блоков «картинка + текст»: подпись, счётчик 1/9, стрелки с таймером. */
export default function MiniSlider({ slides, corner = 'tr', badge, autoplay = 6000, className }: Props) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const ref = useRef<HTMLDivElement>(null)
  const { running, hoverProps } = useAutoplay(ref, slides.length > 1 && autoplay > 0)
  const go = (d: 1 | -1) => setState(([i]) => [(i + d + slides.length) % slides.length, d])
  const slide = slides[index]

  return (
    <figure ref={ref} className={cn('w-full', className)} {...hoverProps}>
      <div className={cn('relative aspect-[16/11] overflow-hidden bg-navy-light', CORNERS[corner])}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            className="absolute inset-0"
            variants={{
              enter: (d: number) => ({ opacity: 0, x: `${d * 6}%`, scale: 1.04 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: `${d * -6}%` }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.9, ease: EASE_OUT }}
            drag={slides.length > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) go(1)
              else if (info.offset.x > 50) go(-1)
            }}
          >
            <Photo src={slide.src} alt={slide.caption} className="h-full w-full" />
          </motion.div>
        </AnimatePresence>

        {badge && (
          <div className="pointer-events-none absolute left-1/2 top-1/2 grid aspect-square w-[34%] max-w-[190px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/20 backdrop-blur-[2px]">
            <span className="font-display text-[clamp(16px,2vw,24px)] font-light text-white">{badge}</span>
          </div>
        )}
      </div>

      <figcaption className="mt-4 flex items-center justify-between gap-4">
        <span className="text-[11px] text-muted">{slide.caption}</span>
        {slides.length > 1 && (
          <span className="flex shrink-0 items-center gap-3">
            <ArrowButton dir="prev" onClick={() => go(-1)} />
            <SlideCounter index={index} total={slides.length} className="text-[13px]" />
            <ArrowButton dir="next" onClick={() => go(1)} progress={running ? { key: index, duration: autoplay, onDone: () => go(1) } : undefined} />
          </span>
        )}
      </figcaption>
    </figure>
  )
}

/** Круглая стрелка. Если передан progress — по контуру бежит таймер до следующего слайда */
function ArrowButton({
  dir,
  onClick,
  progress,
}: {
  dir: 'prev' | 'next'
  onClick: () => void
  progress?: { key: number; duration: number; onDone: () => void }
}) {
  const Icon = dir === 'prev' ? ArrowLeft : ArrowRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Предыдущее фото' : 'Следующее фото'}
      className="group relative grid h-10 w-10 place-items-center rounded-full text-navy transition-colors hover:bg-navy hover:text-white"
    >
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r="19.25" fill="none" stroke="currentColor" strokeOpacity={0.35} strokeWidth="1" />
        {progress && (
          <motion.circle
            key={progress.key}
            cx="20"
            cy="20"
            r="19.25"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: progress.duration / 1000, ease: 'linear' }}
            onAnimationComplete={progress.onDone}
          />
        )}
      </svg>
      <Icon size={16} strokeWidth={1.25} />
    </button>
  )
}
