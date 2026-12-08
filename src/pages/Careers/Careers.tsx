import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { COMPANY } from '@/constants'
import { cn } from '@/lib/cn'
import { PHOTOS } from '@/assets/photos'
import { VACANCIES, type Vacancy } from '@/data/careers'
import PageHeader from '@/components/sections/PageHeader'
import Photo from '@/components/ui/Photo'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import { useLeadModal } from '@/components/forms/leadModalContext'
import NextSection from '@/components/layout/NextSection'

const DEPTS = ['Все', ...new Set(VACANCIES.map((v) => v.dept))] as const
const VALUES = [
  ['Растём вместе', 'Обучение за счёт компании и понятный путь от стажёра до руководителя.'],
  ['Честно', 'Белая зарплата, вовремя, без сюрпризов. Полный соцпакет.'],
  ['Безопасно', 'Спецодежда, страхование и строгий контроль техники безопасности на объектах.'],
]

/** Карьера: ценности и вакансии с фильтром по направлению */
export default function Careers() {
  const [dept, setDept] = useState<string>('Все')
  const [open, setOpen] = useState<string | null>(null)
  const list = useMemo(() => VACANCIES.filter((v) => dept === 'Все' || v.dept === dept), [dept])

  return (
    <div>
      <Helmet>
        <title>Карьера — {COMPANY.name}</title>
      </Helmet>
      <PageHeader title="Карьера">
        <p>Строим дома, в которых сами хотели бы жить. Ищем людей, которым это тоже важно.</p>
      </PageHeader>

      <div className="px-4 md:px-[3vw]">
        <Photo src={PHOTOS.construction_2} alt="Команда BAITECH на объекте" parallax eager className="aspect-[16/9] rounded-tr-[clamp(40px,7vw,110px)] md:aspect-[21/9]" />
      </div>

      <section className="grid gap-10 px-4 py-16 md:grid-cols-3 md:px-[8vw] md:py-24">
        {VALUES.map(([t, text], i) => (
          <Reveal key={t} delay={i * 0.1} className="border-t border-line pt-6">
            <h2 className="font-display text-[26px] font-light normal-case">{t}</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted">{text}</p>
          </Reveal>
        ))}
      </section>

      <section className="bg-surface px-4 py-16 md:px-[8vw] md:py-24">
        <LineReveal lines={['Вакансии']} className="text-[clamp(30px,4vw,56px)]" />
        <div className="mt-8 flex flex-wrap gap-1.5" role="group" aria-label="Направление">
          {DEPTS.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={dept === d}
              onClick={() => setDept(d)}
              className={cn('rounded-full border px-4 py-2 text-[12px] transition-colors', dept === d ? 'border-navy bg-navy text-white' : 'border-line bg-white hover:border-navy')}
            >
              {d}
            </button>
          ))}
        </div>
        <ul className="mt-8 space-y-3">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((v) => (
              <motion.li key={v.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-2xl bg-white">
                <VacancyItem v={v} open={open === v.id} onToggle={() => setOpen(open === v.id ? null : v.id)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </section>

      <NextSection to="/news" title="Новости" />
    </div>
  )
}

function VacancyItem({ v, open, onToggle }: { v: Vacancy; open: boolean; onToggle: () => void }) {
  const openLead = useLeadModal()
  return (
    <>
      <button type="button" aria-expanded={open} onClick={onToggle} className="flex w-full flex-wrap items-center gap-x-8 gap-y-2 p-5 text-left md:p-7">
        <span className="min-w-[220px] flex-1 font-display text-[clamp(20px,2vw,26px)] font-light">{v.title}</span>
        <span className="text-[13px] text-muted">{v.place}</span>
        <span className="text-[13px]">{v.salary}</span>
        <Plus size={22} strokeWidth={1.3} className={cn('ml-auto shrink-0 transition-transform duration-300', open && 'rotate-45')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="grid gap-8 border-t border-line/60 p-5 md:grid-cols-3 md:p-7">
              <p className="text-[14px] leading-relaxed">{v.about}</p>
              {[
                ['Задачи', v.tasks],
                ['Мы ждём', v.needs],
              ].map(([t, items]) => (
                <div key={t as string}>
                  <p className="text-[12px] uppercase tracking-[0.12em] text-muted">{t as string}</p>
                  <ul className="prose-text mt-3 text-[14px]">
                    {(items as string[]).map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <button
                type="button"
                onClick={() => openLead({ title: 'Откликнуться', subject: `Вакансия: ${v.title}`, text: 'Оставьте контакты — HR свяжется с вами в течение двух дней.' })}
                className="w-fit rounded-full bg-navy px-7 py-3.5 text-[13px] text-white transition-colors hover:bg-green md:col-span-3"
              >
                Откликнуться
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
