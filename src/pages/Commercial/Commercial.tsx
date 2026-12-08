import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowUpRight } from 'lucide-react'
import { CATALOG_PATH, COMPANY } from '@/constants'
import { PHOTOS } from '@/assets/photos'
import { projectBySlug } from '@/data/projects'
import { PROPERTIES } from '@/features/catalog/data'
import { plural } from '@/features/catalog/format'
import PropertyGrid from '@/features/catalog/components/PropertyGrid'
import SplitTitle from '@/components/motion/SplitTitle'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import Photo from '@/components/ui/Photo'
import HorizontalScroll from '@/components/sections/HorizontalScroll'
import NextSection from '@/components/layout/NextSection'
import LeadForm from '@/components/forms/LeadForm'

const commercial = PROPERTIES.filter((p) => p.kind === 'commercial' && !p.reserved)

const FORMATS = [
  { type: 'Офис', title: 'Офисы', text: 'Открытые пространства от 45 м² с отделкой white box и панорамными окнами.', image: PHOTOS.facade_glass },
  { type: 'Торговое помещение', title: 'Ритейл', text: 'Первые этажи с витринами на улицу и отдельными входами — трафик жителей и прохожих.', image: PHOTOS.facade_night },
  { type: 'Ресторан', title: 'Рестораны', text: 'Помещения с вытяжкой, усиленной электрикой и летними террасами.', image: PHOTOS.lounge },
]

const STATS = [
  { value: '48 000', unit: 'м²', label: 'коммерческих площадей в портфеле' },
  { value: '120', unit: '+', label: 'арендаторов в сданных домах' },
  { value: '9', unit: '%', label: 'средняя доходность от аренды' },
]

const STEPS = [
  ['Подбор', 'Предложим помещения под ваш бизнес: трафик, планировку, мощности.'],
  ['Расчёт', 'Покажем прогноз доходности и окупаемости для инвестора.'],
  ['Сделка', 'Договор купли-продажи или долгосрочной аренды, рассрочка до 24 месяцев.'],
  ['Отделка', 'Отделаем помещение под ключ по вашему брендбуку.'],
  ['Управление', 'Найдём арендатора и возьмём на себя эксплуатацию.'],
]

/** Коммерческая недвижимость: форматы, цифры, как работаем, свободные помещения */
export default function Commercial() {
  const plaza = projectBySlug('baitech-plaza')

  return (
    <div>
      <Helmet>
        <title>Коммерческая недвижимость — {COMPANY.name}</title>
        <meta name="description" content="Офисы, торговые помещения и рестораны в проектах BAITECH: продажа и аренда." />
      </Helmet>

      <header className="px-4 pb-10 pt-14 md:px-[8vw] md:pt-24">
        <SplitTitle className="text-[clamp(36px,6.5vw,92px)]">Коммерческая недвижимость</SplitTitle>
        <Reveal delay={0.5} className="mt-6 max-w-[560px] text-[14px] leading-relaxed">
          <p>Помещения для бизнеса в жилых кварталах и бизнес-центрах BAITECH: покупка, аренда и управление.</p>
        </Reveal>
      </header>

      <div className="px-4 md:px-[3vw]">
        <Photo src={plaza?.image ?? PHOTOS.facade_glass} alt="BAITECH Плаза" parallax eager className="aspect-[16/9] rounded-tr-[clamp(40px,7vw,110px)] md:aspect-[21/9]" />
      </div>

      <section className="grid gap-10 px-4 py-16 md:grid-cols-3 md:px-[8vw] md:py-28">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="border-t border-line pt-6">
            <p className="font-display text-[clamp(44px,5vw,72px)] font-light leading-none">
              <CountUp value={s.value} />
              <span className="ml-1 text-[0.5em]">{s.unit}</span>
            </p>
            <p className="mt-3 text-[13px] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </section>

      <section className="px-4 pb-16 md:px-[3vw] md:pb-24">
        <LineReveal lines={['Форматы']} className="mb-10 text-[clamp(30px,4vw,56px)] md:px-[5vw]" />
        <div className="grid gap-4 md:grid-cols-3">
          {FORMATS.map((f, i) => {
            const n = commercial.filter((p) => p.type === f.type).length
            return (
              <Reveal key={f.type} delay={i * 0.1}>
                <Link
                  to={`${CATALOG_PATH}?kind=commercial&type=${encodeURIComponent(f.type)}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-tr-[clamp(40px,6vw,90px)] bg-navy text-white"
                >
                  <img src={f.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent" />
                  <div className="absolute inset-x-6 bottom-6">
                    <h3 className="font-display text-[32px] font-light">{f.title}</h3>
                    <p className="mt-2 text-[13px] text-white/85">{f.text}</p>
                    <p className="mt-4 inline-flex items-center gap-2 text-[13px]">
                      {n} {plural(n, ['помещение', 'помещения', 'помещений'])}
                      <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" />
                    </p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <div className="bg-surface">
        <HorizontalScroll title={<LineReveal lines={['Как мы', 'работаем']} className="text-[clamp(30px,4vw,56px)]" />}>
          {STEPS.map(([t, text], i) => (
            <article key={t} className="flex h-[300px] w-[78vw] shrink-0 snap-start flex-col justify-between rounded-2xl bg-white p-7 md:h-[46vh] md:w-[34vw] md:p-10">
              <span className="font-display text-[clamp(48px,6vw,96px)] font-light leading-none text-green">0{i + 1}</span>
              <div>
                <h3 className="font-display text-[26px] font-light normal-case">{t}</h3>
                <p className="mt-3 max-w-[380px] text-[14px] leading-relaxed text-muted">{text}</p>
              </div>
            </article>
          ))}
        </HorizontalScroll>
      </div>

      <section className="px-4 py-16 md:px-[3vw] md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:px-[5vw]">
          <LineReveal lines={['Свободные', 'помещения']} className="text-[clamp(30px,4vw,56px)]" />
          <Link to={`${CATALOG_PATH}?kind=commercial`} className="rounded-full bg-navy px-7 py-4 text-[13px] text-white transition-colors hover:bg-green">
            Все {commercial.length} в подборе
          </Link>
        </div>
        <PropertyGrid items={commercial.slice(0, 6)} />
      </section>

      <section className="bg-navy px-4 py-16 text-white md:px-[8vw] md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-[6vw]">
          <div>
            <LineReveal lines={['Отдел', 'коммерции']} className="text-[clamp(30px,4vw,56px)]" />
            <p className="mt-6 max-w-[420px] text-[14px] leading-relaxed text-white/80">
              Расскажите о бизнесе или инвестиционной задаче — подберём помещения и пришлём расчёт доходности.
            </p>
          </div>
          <LeadForm subject="Коммерческая недвижимость" dark withComment submitLabel="Получить подборку" />
        </div>
      </section>

      <NextSection to="/seismo" title="Сейсмостойкость" />
    </div>
  )
}
