import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'
import { useAutoplay } from '@/hooks/useAutoplay'
import CircleButton from '@/components/ui/CircleButton'
import Photo from '@/components/ui/Photo'
import type { MediaSlide } from './MiniSlider'
import SlideCounter from './SlideCounter'

type Props = { slides: MediaSlide[]; autoplay?: number; inset?: boolean }

/** Слайдер на всю ширину: белые круглые стрелки по бокам, большой счётчик «4/5», подпись под фото. */
export default function WideSlider({ slides, autoplay = 7000, inset }: Props) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const ref = useRef<HTMLElement>(null)
  const { running, hoverProps } = useAutoplay(ref, autoplay > 0 && slides.length > 1)
  const go = (d: 1 | -1) => setState(([i]) => [(i + d + slides.length) % slides.length, d])
  const slide = slides[index]

  return (
    <section ref={ref} className={inset ? 'px-4 md:px-[3vw]' : undefined} {...hoverProps} aria-roledescription="карусель">
      <div className="relative h-[clamp(300px,52vw,760px)] overflow-hidden bg-navy">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            className="absolute inset-0"
            variants={{
              enter: (d: number) => ({ clipPath: d > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }),
              center: { clipPath: 'inset(0 0 0 0%)' },
              exit: { opacity: 0.6 },
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 1.1, ease: EASE_OUT }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1)
              else if (info.offset.x > 60) go(-1)
            }}
          >
            <Photo src={slide.src} alt={slide.caption} parallax className="h-full w-full" />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-deep/45 to-transparent" />

        <CircleButton dir="prev" variant="white" onClick={() => go(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 md:left-[2vw]" />
        <CircleButton dir="next" variant="white" onClick={() => go(1)} className="absolute right-4 top-1/2 -translate-y-1/2 md:right-[2vw]" />
        <SlideCounter index={index} total={slides.length} className="absolute bottom-5 left-1/2 -translate-x-1/2 font-display text-[26px] text-white" />

        {/* Невидимый таймер автопрокрутки: перезапускается на каждом слайде */}
        {running && (
          <motion.span
            key={index}
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] bg-white/80"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: autoplay / 1000, ease: 'linear' }}
            onAnimationComplete={() => go(1)}
          />
        )}
      </div>
      <p className={`mt-3 text-[11px] text-muted ${inset ? '' : 'px-4 md:px-[3vw]'}`}>{slide.caption}</p>
    </section>
  )
}
