import { Helmet } from 'react-helmet-async'
import { COMPANY } from '@/constants'
import { PHOTOS } from '@/assets/photos'
import PageHeader from '@/components/sections/PageHeader'
import Photo from '@/components/ui/Photo'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import ScrollCircles from '@/components/sections/ScrollCircles'
import FeatureRow from '@/components/sections/FeatureRow'
import MiniSlider from '@/components/sections/MiniSlider'
import NextSection from '@/components/layout/NextSection'

const STATS = [
  { value: '2019', label: 'год основания' },
  { value: '12', label: 'проектов в портфеле' },
  { value: '650', label: 'сотрудников и инженеров' },
  { value: '420 000', label: 'м² построено' },
]

/** О компании: история, цифры, принципы */
export default function About() {
  return (
    <div>
      <Helmet>
        <title>О компании — {COMPANY.name}</title>
        <meta name="description" content="BAITECH — девелопер и генподрядчик из Бишкека. Строим сейсмостойкие дома и обслуживаем их после сдачи." />
      </Helmet>
      <PageHeader title="О компании">
        <p>
          BAITECH — девелопер и генеральный подрядчик из Бишкека. Сами проектируем, строим и обслуживаем дома — поэтому
          отвечаем за результат целиком.
        </p>
      </PageHeader>

      <div className="px-4 md:px-[3vw]">
        <Photo src={PHOTOS.bishkek_aerial} alt="Бишкек" parallax eager className="aspect-[16/9] rounded-tr-[clamp(40px,7vw,110px)] md:aspect-[21/9]" />
      </div>

      <section className="grid grid-cols-2 gap-x-6 gap-y-10 px-4 py-16 md:grid-cols-4 md:px-[8vw] md:py-28">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="border-t border-line pt-6">
            <p className="font-display text-[clamp(36px,4.4vw,64px)] font-light leading-none">
              <CountUp value={s.value} />
            </p>
            <p className="mt-3 text-[13px] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </section>

      <ScrollCircles rings={['Проект', 'Стройка', 'Сервис']} words={['Ответственность', 'Качество', 'Забота']} word="Полный цикл">
        <p>Мы не передаём дом от одной компании к другой. Одна команда отвечает за него от эскиза до ремонта крана через десять лет.</p>
      </ScrollCircles>

      <FeatureRow
        title="Своё производство"
        media={<MiniSlider slides={[{ src: PHOTOS.construction_3, caption: 'Производственная база' }, { src: PHOTOS.construction_1, caption: 'Армирование' }]} corner="tr" />}
      >
        <p>Собственный парк техники, бетонный узел и лаборатория. Мы не зависим от подрядчиков в главном — в сроках и качестве каркаса.</p>
      </FeatureRow>
      <FeatureRow
        title="Люди"
        mediaRight
        media={<MiniSlider slides={[{ src: PHOTOS.lounge, caption: 'Офис продаж' }]} corner="tl" autoplay={0} />}
      >
        <p>650 сотрудников: инженеры, архитекторы, мастера и сервисная служба. Половина руководителей выросла внутри компании.</p>
      </FeatureRow>

      <section className="px-4 py-16 md:px-[8vw] md:py-24">
        <LineReveal lines={['Миссия']} className="text-[clamp(30px,4vw,56px)]" />
        <Reveal className="mt-8 max-w-[820px] font-display text-[clamp(22px,2.6vw,36px)] font-light leading-snug">
          <p>Строить дома, в которых спокойно жить: надёжные при землетрясении, удобные каждый день и ухоженные через годы.</p>
        </Reveal>
      </section>

      <NextSection to="/metod" title="Метод BAITECH" />
    </div>
  )
}
