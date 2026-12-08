import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useMediaQuery } from '@/hooks/useMediaQuery'

type Props = { title?: ReactNode; children: ReactNode; id?: string }

/**
 * Горизонтальная лента, которая едет вбок, пока страницу крутят вниз.
 * Высота секции = ширине ленты, поэтому скорость естественная. На телефоне — обычный свайп.
 */
export default function HorizontalScroll({ title, children, id }: Props) {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const desktop = useMediaQuery('(min-width: 768px)')

  useLayoutEffect(() => {
    const el = track.current
    if (!el || !desktop) return
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [desktop])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  if (!desktop)
    return (
      <section id={id} className="scroll-mt-[125px] py-16">
        {title && <div className="mb-8 px-4">{title}</div>}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none]">{children}</div>
      </section>
    )

  return (
    <section id={id} ref={section} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[60px]">
        {title && <div className="mb-10 px-[8vw]">{title}</div>}
        <motion.div ref={track} style={{ x }} className="flex w-max gap-6 px-[8vw]">
          {children}
        </motion.div>
      </div>
    </section>
  )
}
