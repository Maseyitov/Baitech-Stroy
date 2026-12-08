import { lazy, Suspense, useMemo, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, useScroll, useTransform } from 'motion/react'
import { Car, FileText, Footprints } from 'lucide-react'
import { CATALOG_PATH, COMPANY } from '@/constants'
import { PROJECTS, STATUS_LABEL, projectBySlug } from '@/data/projects'
import { PROPERTIES } from '@/features/catalog/data'
import { formatPrice, plural } from '@/features/catalog/format'
import SplitTitle from '@/components/motion/SplitTitle'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import NextSection from '@/components/layout/NextSection'
import SectionNav, { type SectionLink } from '@/components/sections/SectionNav'
import WideSlider from '@/components/sections/WideSlider'
import MiniSlider from '@/components/sections/MiniSlider'
import FeatureRow from '@/components/sections/FeatureRow'
import LeadForm from '@/components/forms/LeadForm'
import { useLeadModal } from '@/components/forms/leadModalContext'
import NotFound from '@/pages/NotFound/NotFound'

const PinMap = lazy(() => import('@/components/ui/PinMap'))

const DOCS = ['Разрешение на строительство', 'Проектная декларация', 'Заключение госэкспертизы', 'Договор долевого участия (образец)']

/** Страница проекта: обложка, разделы с липким подменю, квартиры, ход стройки, заявка. */
export default function Project() {
  const { slug = '' } = useParams()
  const project = projectBySlug(slug)
  const openLead = useLeadModal()
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Сводка по квартирам проекта: тип → количество и цена «от»
  const flats = useMemo(() => {
    const groups = new Map<string, { count: number; minArea: number; minPrice: number }>()
    for (const p of PROPERTIES) {
      if (p.projectId !== slug || p.reserved) continue
      const g = groups.get(p.type) ?? { count: 0, minArea: Infinity, minPrice: Infinity }
      g.count++
      g.minArea = Math.min(g.minArea, p.area)
      g.minPrice = Math.min(g.minPrice, p.price)
      groups.set(p.type, g)
    }
    return [...groups].sort((a, b) => b[1].count - a[1].count)
  }, [slug])

  // Мемо — иначе карта пересоздаётся при каждой перерисовке
  const pins = useMemo(() => (project ? [{ id: project.slug, name: project.name, coords: project.coords, color: project.color }] : []), [project])

  if (!project) return <NotFound />

  const p = project
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length]
  const subject = `Проект ${p.name}`
  const nav: SectionLink[] = [
    { id: 'o-proekte', label: 'О проекте' },
    { id: 'osobennosti', label: 'Особенности' },
    { id: 'galereya', label: 'Галерея' },
    { id: 'raspolozhenie', label: 'Расположение' },
    ...(flats.length ? [{ id: 'kvartiry', label: 'Квартиры' }] : []),
    ...(p.progress ? [{ id: 'hod-stroitelstva', label: 'Ход строительства' }] : []),
    { id: 'dokumenty', label: 'Документы' },
    { id: 'zayavka', label: 'Заявка' },
  ]
  const facts = [
    ['Статус', STATUS_LABEL[p.status]],
    [p.finished ? 'Сдан' : 'Срок сдачи', p.completion],
    ['Этажность', p.floors],
    ['Квартир', String(p.flats)],
    ['Потолки', p.ceiling],
  ]

  return (
    <div>
      <Helmet>
        <title>
          {p.name} — {p.format} от {COMPANY.name}
        </title>
        <meta name="description" content={p.tagline} />
      </Helmet>

      {/* Обложка: фото уходит медленнее страницы, текст — быстрее */}
      <section ref={hero} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-navy-deep text-white">
        <motion.img src={p.image} alt={p.name} style={{ y: imgY }} className="absolute inset-0 h-[115%] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/25 to-navy-deep/30" />
        <motion.div style={{ y: textY, opacity: fade }} className="absolute inset-x-4 bottom-8 md:inset-x-[8vw] md:bottom-20">
          <p className="mb-4 text-[12px] uppercase tracking-[0.18em] text-white/80">
            {p.segment} · {p.format} · {p.district}
          </p>
          <SplitTitle className="text-[clamp(40px,8vw,120px)] leading-[0.95]">{p.name}</SplitTitle>
          <Reveal delay={0.6} className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-white/90">
            <p>{p.tagline}</p>
          </Reveal>
          <Reveal delay={0.8} className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`${CATALOG_PATH}?project=${p.slug}`}
              className="rounded-full bg-white px-6 py-3.5 text-[13px] text-navy md:px-7 md:py-4 transition-colors hover:bg-green hover:text-white"
            >
              Выбрать квартиру
            </Link>
            <button
              type="button"
              onClick={() => openLead({ title: 'Запись на просмотр', subject, text: `Покажем ${p.name} и ответим на вопросы.` })}
              className="rounded-full border border-white/60 px-6 py-3.5 text-[13px] md:px-7 md:py-4 transition-colors hover:bg-white hover:text-navy"
            >
              Записаться на просмотр
            </button>
          </Reveal>
        </motion.div>
      </section>

      <SectionNav items={nav} />

      {/* Ключевые цифры */}
      <section id="o-proekte" className="scroll-mt-[125px] px-4 py-16 md:px-[8vw] md:py-28">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-line pb-12 md:grid-cols-5">
          {facts.map(([k, v], i) => (
            <Reveal key={k} delay={i * 0.08}>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{k}</dt>
              <dd className="mt-2 font-display text-[clamp(22px,2.4vw,34px)] font-light">{v}</dd>
            </Reveal>
          ))}
        </dl>
        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-[6vw]">
          <LineReveal lines={['О проекте']} className="text-[clamp(30px,4vw,56px)]" />
          <Reveal className="prose-text text-[15px] leading-relaxed">
            {p.about.map((t) => (
              <p key={t.slice(0, 20)}>{t}</p>
            ))}
            <p className="text-muted">{p.address}</p>
          </Reveal>
        </div>
      </section>

      <div id="osobennosti" className="scroll-mt-[125px]">
        {p.highlights.map((h, i) => (
          <FeatureRow
            key={h.title}
            title={h.title}
            mediaRight={i % 2 === 1}
            media={<MiniSlider slides={[{ src: h.image, caption: h.title }]} corner={i % 2 ? 'tl' : 'tr'} autoplay={0} />}
          >
            <p>{h.text}</p>
          </FeatureRow>
        ))}
      </div>

      <section id="galereya" className="scroll-mt-[125px] py-16 md:py-24">
        <LineReveal lines={['Галерея']} className="mb-10 px-4 text-[clamp(30px,4vw,56px)] md:px-[8vw]" />
        <WideSlider slides={p.gallery} inset />
      </section>

      <section id="raspolozhenie" className="scroll-mt-[125px] px-4 py-16 md:px-[8vw] md:py-24">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr] md:gap-[5vw]">
          <div>
            <LineReveal lines={['Расположение']} className="text-[clamp(30px,4vw,56px)]" />
            <p className="mt-4 text-[14px] text-muted">{p.address}</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {p.nearby.map((n) => (
                <li key={n.name} className="flex items-center justify-between gap-4 py-4 text-[14px]">
                  <span>{n.name}</span>
                  <span className="inline-flex shrink-0 items-center gap-2 text-muted">
                    {n.by === 'walk' ? <Footprints size={15} /> : <Car size={15} />}
                    {n.minutes} мин
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Suspense fallback={<div className="h-[420px] animate-pulse rounded-2xl bg-surface" />}>
            <PinMap pins={pins} focus={p.coords} label="Расположение" className="h-[420px] overflow-hidden rounded-tl-[clamp(40px,6vw,90px)] md:h-[560px]" />
          </Suspense>
        </div>
      </section>

      {flats.length > 0 && (
        <section id="kvartiry" className="scroll-mt-[125px] bg-surface px-4 py-16 md:px-[8vw] md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <LineReveal lines={['Квартиры', 'в продаже']} className="text-[clamp(30px,4vw,56px)]" />
            <Link
              to={`${CATALOG_PATH}?project=${p.slug}`}
              className="rounded-full bg-navy px-7 py-4 text-[13px] text-white transition-colors hover:bg-green"
            >
              Все предложения
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {flats.map(([type, g], i) => (
              <Reveal key={type} delay={i * 0.06}>
                <Link
                  to={`${CATALOG_PATH}?project=${p.slug}`}
                  className="block rounded-2xl bg-white p-6 transition-shadow hover:shadow-[0_10px_40px_rgb(14_46_91/0.12)]"
                >
                  <p className="text-[13px] text-muted">
                    {g.count} {plural(g.count, ['предложение', 'предложения', 'предложений'])}
                  </p>
                  <h3 className="mt-2 font-display text-[24px] font-light normal-case">{type}</h3>
                  <p className="mt-6 text-[14px]">
                    от {Math.round(g.minArea)} м² · от {formatPrice(g.minPrice, 'KGS')}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {p.progress && (
        <section id="hod-stroitelstva" className="scroll-mt-[125px] px-4 py-16 md:px-[8vw] md:py-24">
          <LineReveal lines={['Ход строительства']} className="text-[clamp(30px,4vw,56px)]" />
          <ol className="mt-10 space-y-14">
            {p.progress.map((s) => (
              <li key={s.month} className="grid gap-6 border-t border-line pt-6 md:grid-cols-[220px_1fr_1.4fr]">
                <p className="font-display text-[22px] font-light">{s.month}</p>
                <p className="text-[14px] leading-relaxed">{s.text}</p>
                <div className="grid grid-cols-2 gap-3">
                  {s.photos.map((src, i) => (
                    <img key={i} src={src} alt={`${s.month}, фото ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section id="dokumenty" className="scroll-mt-[125px] px-4 pb-16 md:px-[8vw] md:pb-24">
        <LineReveal lines={['Документы']} className="text-[clamp(30px,4vw,56px)]" />
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {DOCS.map((d) => (
            <li key={d}>
              <button
                type="button"
                onClick={() => openLead({ title: 'Запрос документов', subject: `${subject}: ${d}`, text: 'Отправим документ в мессенджер или на почту.' })}
                className="flex w-full items-center gap-4 rounded-2xl border border-line p-5 text-left text-[14px] transition-colors hover:border-navy"
              >
                <FileText size={22} strokeWidth={1.3} className="shrink-0 text-green" />
                <span className="flex-1">{d}</span>
                <span className="text-[12px] text-muted">PDF</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="zayavka" className="scroll-mt-[125px] bg-navy px-4 py-16 text-white md:px-[8vw] md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-[6vw]">
          <div>
            <LineReveal lines={['Узнать больше', `о ${p.name}`]} className="text-[clamp(30px,4vw,56px)]" />
            <p className="mt-6 max-w-[420px] text-[14px] leading-relaxed text-white/80">
              Оставьте контакты — менеджер расскажет о планировках, условиях рассрочки и запишет на просмотр.
            </p>
          </div>
          <LeadForm subject={subject} withComment dark submitLabel="Отправить заявку" />
        </div>
      </section>

      <NextSection to={`/projects/${next.slug}`} title={next.name} />
    </div>
  )
}
