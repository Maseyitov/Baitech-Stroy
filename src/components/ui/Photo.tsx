import { useRef } from 'react'
import { ImageIcon } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/cn'

type Props = {
  /** Путь к фото. Нет фото — рисуется аккуратная заглушка с подписью, что сюда поставить */
  src?: string
  alt: string
  className?: string
  /** Лёгкий параллакс: фото чуть медленнее прокрутки */
  parallax?: boolean
  /** Грузить сразу (первый экран) */
  eager?: boolean
}

/** Фото в рамке, которая обрезает лишнее (рамку задаёт className: размеры, скругления). */
export default function Photo({ src, alt, className, parallax, eager }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const moving = parallax && !reduced

  return (
    <div ref={ref} className={cn('relative overflow-hidden bg-navy-light', className)}>
      {src ? (
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          style={moving ? { y, scale: 1.16 } : undefined}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        // Заглушка: тёмно-синий градиент + подпись, какое фото здесь будет
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,var(--color-navy)_0%,var(--color-navy-light)_60%,var(--color-blue)_130%)] text-white/70"
        >
          <div className="absolute inset-0 opacity-[0.08] [background-image:repeating-linear-gradient(45deg,#fff_0_1px,transparent_1px_22px)]" />
          <ImageIcon size={28} strokeWidth={1} className="relative" />
          <span className="absolute bottom-4 left-5 right-5 text-[10px] uppercase tracking-[0.16em] text-white/60">{alt}</span>
        </div>
      )}
    </div>
  )
}
