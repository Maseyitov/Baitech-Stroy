import { useRef, useState, type ReactNode } from 'react'
import { Play } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import LineReveal from '@/components/motion/LineReveal'
import VideoModal from './VideoModal'

type Props = {
  /** Короткое беззвучное видео на фоне */
  video: string
  title: string[]
  /** Если указано — кнопка «Смотреть видео» открывает это видео со звуком */
  fullVideo?: string
  /** Крупный знак сбоку, например «XL» */
  aside?: ReactNode
  id?: string
}

/** Видео на всю ширину с заголовком. При прокрутке видео плавно «приближается» к экрану. */
export default function VideoBanner({ video, title, fullVideo, aside, id }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.18, 1])
  const inset = useTransform(scrollYProgress, [0, 0.45], ['6%', '0%'])
  const clipPath = useTransform(inset, (v) => `inset(${v} ${v} ${v} ${v} round 24px)`)

  return (
    <section ref={ref} id={id} data-section={id} className="relative scroll-mt-[130px] overflow-hidden">
      <motion.div className="relative h-[clamp(360px,48vw,720px)]" style={reduced ? undefined : { clipPath }}>
        <motion.video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          style={reduced ? undefined : { scale }}
        />
        <div className="absolute inset-0 bg-navy-deep/45" />
        <div className="relative flex h-full flex-col items-center justify-center gap-6 px-4 text-center text-white">
          <LineReveal lines={title} className="text-[clamp(26px,4vw,52px)]" />
          {fullVideo && (
            <button type="button" onClick={() => setOpen(true)} className="group flex flex-col items-center gap-2 text-[12px]">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-navy transition-transform duration-300 group-hover:scale-110 group-hover:bg-green group-hover:text-white">
                <Play size={22} strokeWidth={1.5} className="translate-x-[2px]" />
              </span>
              Смотреть видео
            </button>
          )}
        </div>
        {aside && <div className="pointer-events-none absolute right-[6vw] top-1/2 hidden -translate-y-1/2 md:block">{aside}</div>}
      </motion.div>
      {fullVideo && <VideoModal src={fullVideo} open={open} onClose={() => setOpen(false)} title={title.join(' ')} />}
    </section>
  )
}
