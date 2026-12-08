import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import Reveal from '@/components/motion/Reveal'

type Props = {
  title?: string
  children: ReactNode
  /** Фото, слайдер или видео */
  media: ReactNode
  /** Фото справа (по умолчанию слева) */
  mediaRight?: boolean
  id?: string
  className?: string
}

/** Блок «картинка + текст» в две колонки; на телефоне картинка сверху. */
export default function FeatureRow({ title, children, media, mediaRight, id, className }: Props) {
  return (
    <section
      id={id}
      data-section={id}
      className={cn(
        'grid scroll-mt-[130px] items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-[6vw] md:px-[3vw] md:py-20',
        className,
      )}
    >
      <Reveal variant="image" className={cn(mediaRight && 'md:order-2')}>
        {media}
      </Reveal>
      <Reveal delay={0.1} className={cn('max-w-[520px]', mediaRight ? 'md:ml-[4vw]' : 'md:mr-[2vw]')}>
        {title && <h2 className="text-[24px] md:text-[32px]">{title}</h2>}
        <div className={cn('prose-text', title && 'mt-6')}>{children}</div>
      </Reveal>
    </section>
  )
}
