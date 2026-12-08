import { Helmet } from 'react-helmet-async'
import { COMPANY } from '@/constants'
import { PHOTOS } from '@/assets/photos'
import PageHeader from '@/components/sections/PageHeader'
import FeatureRow from '@/components/sections/FeatureRow'
import MiniSlider from '@/components/sections/MiniSlider'
import LeadSection from '@/components/forms/LeadSection'
import NextSection from '@/components/layout/NextSection'

const SERVICES = [
  { title: 'Генеральный подряд', text: 'Строим объекты под ключ для частных и государственных заказчиков: жильё, офисы, социальные объекты. Фиксированная смета и график.', image: PHOTOS.construction_2 },
  { title: 'Проектирование', text: 'Архитектура, конструктив с сейсмическим расчётом, инженерные сети. Сопровождаем проект в экспертизе.', image: PHOTOS.facade_modern },
  { title: 'Отделка и интерьеры', text: 'Ремонт квартир и коммерческих помещений по дизайн-проекту — в наших домах и у других застройщиков.', image: PHOTOS.kitchen },
  { title: 'Управление недвижимостью', text: 'Эксплуатация жилых и офисных зданий: инженерия, клининг, охрана, работа с арендаторами.', image: PHOTOS.lobby },
]

/** Услуги компании для внешних заказчиков */
export default function Services() {
  return (
    <div>
      <Helmet>
        <title>Услуги — {COMPANY.name}</title>
      </Helmet>
      <PageHeader title="Услуги">
        <p>Опыт собственных проектов — для ваших задач. Берёмся за проект целиком или за отдельный этап.</p>
      </PageHeader>
      {SERVICES.map((s, i) => (
        <FeatureRow
          key={s.title}
          title={s.title}
          mediaRight={i % 2 === 1}
          media={<MiniSlider slides={[{ src: s.image, caption: s.title }]} corner={i % 2 ? 'tl' : 'tr'} autoplay={0} />}
        >
          <p>{s.text}</p>
        </FeatureRow>
      ))}
      <LeadSection title={['Обсудить', 'проект']} text="Расскажите о задаче — пришлём предложение и сроки." subject="Услуги: заказ" />
      <NextSection to="/realizatsiya" title="Реализованные проекты" />
    </div>
  )
}
