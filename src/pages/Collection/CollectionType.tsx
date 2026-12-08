import { useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, useScroll, useTransform } from 'motion/react'
import { CATALOG_PATH, COMPANY } from '@/constants'
import { COLLECTIONS, collectionBySlug } from '@/data/collection'
import { PROPERTIES } from '@/features/catalog/data'
import PropertyGrid from '@/features/catalog/components/PropertyGrid'
import SplitTitle from '@/components/motion/SplitTitle'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import FeatureRow from '@/components/sections/FeatureRow'
import MiniSlider from '@/components/sections/MiniSlider'
import NextSection from '@/components/layout/NextSection'
import LeadForm from '@/components/forms/LeadForm'
import NotFound from '@/pages/NotFound/NotFound'

/** Страница формата из коллекции: обложка, особенности, свободные объекты, заявка */
export default function CollectionType() {
  const { type = '' } = useParams()
  const c = collectionBySlug(type)
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  // Фото сжимается в рамку, а не просто уезжает
  const inset = useTransform(scrollYProgress, [0, 1], ['inset(0% 0% 0% 0%)', 'inset(8% 6% 0% 6% round 0 120px 0 0)'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1])

  if (!c) return <NotFound />

  const items = PROPERTIES.filter((p) => c.types.includes(p.type) && !p.reserved).slice(0, 6)
  const total = PROPERTIES.filter((p) => c.types.includes(p.type) && !p.reserved).length
  const next = COLLECTIONS[(COLLECTIONS.indexOf(c) + 1) % COLLECTIONS.length]
  const podbor = `${CATALOG_PATH}?type=${encodeURIComponent(c.types.join(','))}`

  return (
    <div>
      <Helmet>
        <title>
          {c.title} — {COMPANY.name}
        </title>
        <meta name="description" content={c.lead} />
      </Helmet>

      <section ref={hero} className="relative h-[100svh] min-h-[560px] overflow-hidden">
        <motion.div style={{ clipPath: inset }} className="absolute inset-0 bg-navy">
          <motion.img src={c.image} alt={c.title} style={{ scale }} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 to-transparent" />
        </motion.div>
        <div className="absolute inset-x-4 bottom-10 text-white md:inset-x-[8vw] md:bottom-16">
          <p className="mb-3 text-[12px] uppercase tracking-[0.18em] text-white/80">Коллекция BAITECH</p>
          <SplitTitle className="text-[clamp(38px,7vw,104px)] leading-[0.95]">{c.title}</SplitTitle>
          <Reveal delay={0.6} className="mt-5 max-w-[520px] text-[15px] text-white/90">
            <p>{c.lead}</p>
          </Reveal>
        </div>
      </section>

      <section className="grid gap-8 px-4 py-16 md:grid-cols-[1fr_1.2fr] md:gap-[6vw] md:px-[8vw] md:py-28">
        <LineReveal lines={['Формат', 'для своих']} className="text-[clamp(30px,4vw,56px)]" />
        <Reveal className="text-[15px] leading-relaxed">
          <p>{c.about}</p>
        </Reveal>
      </section>

      {c.features.map((f, i) => (
        <FeatureRow
          key={f.title}
          title={f.title}
          mediaRight={i % 2 === 1}
          media={<MiniSlider slides={[{ src: f.image, caption: f.title }]} corner={i % 2 ? 'tl' : 'tr'} autoplay={0} />}
        >
          <p>{f.text}</p>
        </FeatureRow>
      ))}

      <section className="bg-surface px-4 py-16 md:px-[3vw] md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:px-[5vw]">
          <LineReveal lines={['Сейчас', 'в продаже']} className="text-[clamp(30px,4vw,56px)]" />
          <Link to={podbor} className="rounded-full bg-navy px-7 py-4 text-[13px] text-white transition-colors hover:bg-green">
            Все {total} в подборе
          </Link>
        </div>
        {items.length ? (
          <PropertyGrid items={items} />
        ) : (
          <p className="py-10 text-center text-muted">Сейчас свободных объектов нет — оставьте заявку, сообщим первыми</p>
        )}
      </section>

      <section className="bg-navy px-4 py-16 text-white md:px-[8vw] md:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:gap-[6vw]">
          <div>
            <LineReveal lines={['Закрытый', 'показ']} className="text-[clamp(30px,4vw,56px)]" />
            <p className="mt-6 max-w-[420px] text-[14px] leading-relaxed text-white/80">
              Часть объектов коллекции не публикуется на сайте. Оставьте контакты — покажем всё, что доступно сейчас.
            </p>
          </div>
          <LeadForm subject={`Коллекция: ${c.title}`} dark withComment submitLabel="Записаться" />
        </div>
      </section>

      <NextSection to={`/collection/${next.slug}`} title={next.title} />
    </div>
  )
}
