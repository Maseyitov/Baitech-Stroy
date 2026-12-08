import { Helmet } from 'react-helmet-async'
import { Clock, KeyRound, ShieldCheck, Smartphone, Sparkles, Wrench } from 'lucide-react'
import { COMPANY } from '@/constants'
import { PHOTOS } from '@/assets/photos'
import PageHeader from '@/components/sections/PageHeader'
import WideSlider from '@/components/sections/WideSlider'
import FeatureRow from '@/components/sections/FeatureRow'
import MiniSlider from '@/components/sections/MiniSlider'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import LeadSection from '@/components/forms/LeadSection'
import NextSection from '@/components/layout/NextSection'

const SERVICES = [
  { Icon: Wrench, title: 'Мастер за 30 минут', text: 'Сантехник, электрик и плотник дежурят в доме круглосуточно.' },
  { Icon: ShieldCheck, title: 'Охрана', text: 'Видеонаблюдение, контроль доступа по лицу и охрана на территории.' },
  { Icon: Sparkles, title: 'Клининг', text: 'Уборка квартир, мытьё окон и химчистка мебели по заявке.' },
  { Icon: KeyRound, title: 'Консьерж', text: 'Примет посылку, вызовет такси, встретит гостей и передаст ключи.' },
  { Icon: Smartphone, title: 'Приложение', text: 'Заявки, пропуска, счётчики и оплата — в телефоне.' },
  { Icon: Clock, title: 'Гарантия 5 лет', text: 'Устраняем недочёты по гарантии без споров и бумажной волокиты.' },
]

/** Сервис для жителей: управляющая компания BAITECH */
export default function Service() {
  return (
    <div>
      <Helmet>
        <title>Сервис для жителей — {COMPANY.name}</title>
      </Helmet>
      <PageHeader title="Сервис">
        <p>Мы не уходим после сдачи дома. Собственная управляющая компания следит за домом, двором и инженерией все годы.</p>
      </PageHeader>

      <WideSlider
        inset
        slides={[
          { src: PHOTOS.lobby, caption: 'Лобби с консьержем' },
          { src: PHOTOS.yard_1, caption: 'Ухоженный двор круглый год' },
          { src: PHOTOS.gym_1, caption: 'Фитнес для жителей' },
        ]}
      />

      <section className="px-4 py-16 md:px-[8vw] md:py-28">
        <LineReveal lines={['Что входит']} className="mb-12 text-[clamp(30px,4vw,56px)]" />
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.08} className="border-t border-line pt-6">
              <Icon size={30} strokeWidth={1.2} className="text-green" />
              <h3 className="mt-5 font-display text-[24px] font-light normal-case">{title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <FeatureRow
        title="Приложение «BAITECH Дом»"
        media={<MiniSlider slides={[{ src: PHOTOS.living, caption: 'Всё о доме — в одном приложении' }]} corner="tr" autoplay={0} />}
      >
        <p>Оставьте заявку мастеру, выпишите пропуск гостю, передайте показания и оплатите услуги. Среднее время реакции — 18 минут.</p>
      </FeatureRow>

      <LeadSection
        title={['Вопрос', 'по дому?']}
        text="Напишите в управляющую компанию — ответим в течение рабочего дня."
        subject="Сервис для жителей"
        submitLabel="Написать"
      />
      <NextSection to="/careers" title="Карьера в BAITECH" />
    </div>
  )
}
