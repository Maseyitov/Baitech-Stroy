import type { ReactNode } from 'react'
import SplitTitle from '@/components/motion/SplitTitle'
import Reveal from '@/components/motion/Reveal'

/** Заголовок раздела: большое название по буквам и короткий текст под ним */
export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="px-4 pb-10 pt-14 md:px-[8vw] md:pb-14 md:pt-24">
      <SplitTitle className="text-[clamp(36px,6.5vw,92px)]">{title}</SplitTitle>
      {children && (
        <Reveal delay={0.5} className="mt-6 max-w-[560px] text-[14px] leading-relaxed">
          {children}
        </Reveal>
      )}
    </header>
  )
}
