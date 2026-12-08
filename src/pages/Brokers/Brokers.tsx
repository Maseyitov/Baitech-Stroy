import { Helmet } from 'react-helmet-async'
import { COMPANY } from '@/constants'
import { PHOTOS } from '@/assets/photos'
import PageHeader from '@/components/sections/PageHeader'
import Photo from '@/components/ui/Photo'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import HorizontalScroll, { StepCard } from '@/components/sections/HorizontalScroll'
import LeadSection from '@/components/forms/LeadSection'
import NextSection from '@/components/layout/NextSection'

const TERMS = [
  { value: '3', unit: '%', label: 'вознаграждение от суммы сделки' },
  { value: '5', unit: 'дней', label: 'срок выплаты после регистрации договора' },
  { value: '30', unit: 'дней', label: 'фиксация клиента за агентом' },
]

const STEPS = [
  ['Регистрация', 'Заключаем агентский договор — онлайн за один день.'],
  ['Фиксация клиента', 'Сообщаете контакты клиента — закрепляем его за вами на 30 дней.'],
  ['Показ', 'Проводим показ вместе с вами или самостоятельно — как удобнее.'],
  ['Сделка', 'Готовим договор, сопровождаем до регистрации.'],
  ['Выплата', 'Перечисляем вознаграждение в течение 5 рабочих дней.'],
]

/** Брокерам и агентствам: условия сотрудничества */
export default function Brokers() {
  return (
    <div>
      <Helmet>
        <title>Брокерам — {COMPANY.name}</title>
      </Helmet>
      <PageHeader title="Брокерам">
        <p>Прозрачные условия для агентств и частных брокеров: фиксация клиента, быстрые выплаты и персональный менеджер.</p>
      </PageHeader>

      <div className="px-4 md:px-[3vw]">
        <Photo src={PHOTOS.lounge} alt="Офис продаж" parallax eager className="aspect-[16/9] rounded-tr-[clamp(40px,7vw,110px)] md:aspect-[21/9]" />
      </div>

      <section className="grid gap-10 px-4 py-16 md:grid-cols-3 md:px-[8vw] md:py-24">
        {TERMS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="border-t border-line pt-6">
            <p className="font-display text-[clamp(44px,5vw,72px)] font-light leading-none">
              <CountUp value={s.value} />
              <span className="ml-2 text-[0.4em]">{s.unit}</span>
            </p>
            <p className="mt-3 text-[13px] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </section>

      <div className="bg-surface">
        <HorizontalScroll title={<LineReveal lines={['Как проходит', 'сделка']} className="text-[clamp(30px,4vw,56px)]" />}>
          {STEPS.map(([t, text], i) => (
            <StepCard key={t} n={i + 1} title={t} text={text} />
          ))}
        </HorizontalScroll>
      </div>

      <LeadSection
        title={['Стать', 'партнёром']}
        text="Оставьте контакты — пришлём агентский договор и презентации проектов."
        subject="Партнёрство для брокеров"
        submitLabel="Стать партнёром"
      />
      <NextSection to="/contacts" title="Контакты" />
    </div>
  )
}
