import type { ReactNode } from 'react'
import LineReveal from '@/components/motion/LineReveal'
import LeadForm from './LeadForm'

type Props = { title: string[]; text: ReactNode; subject: string; submitLabel?: string; id?: string }

/** Тёмный блок «заголовок + текст слева, форма справа» — в конце большинства страниц */
export default function LeadSection({ title, text, subject, submitLabel = 'Отправить заявку', id }: Props) {
  return (
    <section id={id} className="scroll-mt-[125px] bg-navy px-4 py-16 text-white md:px-[8vw] md:py-24">
      <div className="grid gap-10 md:grid-cols-2 md:gap-[6vw]">
        <div>
          <LineReveal lines={title} className="text-[clamp(30px,4vw,56px)]" />
          <div className="mt-6 max-w-[420px] text-[14px] leading-relaxed text-white/80">{text}</div>
        </div>
        <LeadForm subject={subject} dark withComment submitLabel={submitLabel} />
      </div>
    </section>
  )
}
