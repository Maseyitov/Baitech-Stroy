import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, useScroll, useSpring } from 'motion/react'
import { COMPANY } from '@/constants'
import { PHOTOS } from '@/assets/photos'
import { PROJECTS } from '@/data/projects'
import PageHeader from '@/components/sections/PageHeader'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import NextSection from '@/components/layout/NextSection'

// Сданные дома: из общего списка + более ранние (только история)
type Item = { year: string; name: string; text: string; image: string; to?: string }
const HISTORY: Item[] = [
  ...PROJECTS.filter((p) => p.finished).map((p) => ({ year: p.completion, name: p.name, text: p.tagline, image: p.image, to: `/projects/${p.slug}` })),
  { year: '2023', name: 'Дом на Токтогула', text: 'Клубный дом на 36 квартир в историческом центре Бишкека.', image: PHOTOS.facade_gold },
  { year: '2021', name: 'ЖК Жибек Жолу', text: 'Первый комплекс компании: 3 корпуса, 280 квартир, школа во дворе.', image: PHOTOS.facade_night },
  { year: '2019', name: 'Офисный центр Манас', text: 'Бизнес-центр класса B+ — с него BAITECH начинал как генподрядчик.', image: PHOTOS.facade_glass },
].sort((a, b) => b.year.localeCompare(a.year))

const STATS = [
  { value: '420 000', unit: 'м²', label: 'построено и сдано' },
  { value: '3 200', unit: '+', label: 'семей получили ключи' },
  { value: '0', unit: '', label: 'сорванных сроков сдачи' },
]

/** Реализованные проекты: лента по годам, линия «прорисовывается» при прокрутке */
export default function Realization() {
  const line = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 70%', 'end 70%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })

  return (
    <div>
      <Helmet>
        <title>Реализованные проекты — {COMPANY.name}</title>
      </Helmet>
      <PageHeader title="Реализация">
        <p>Дома, которые мы построили и сдали. Каждый — в срок, каждый — под обслуживанием нашей управляющей компании.</p>
      </PageHeader>

      <section className="grid gap-10 px-4 pb-16 md:grid-cols-3 md:px-[8vw] md:pb-24">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="border-t border-line pt-6">
            <p className="font-display text-[clamp(44px,5vw,72px)] font-light leading-none">
              <CountUp value={s.value} />
              {s.unit && <span className="ml-1 text-[0.5em]">{s.unit}</span>}
            </p>
            <p className="mt-3 text-[13px] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </section>

      <ol ref={line} className="relative px-4 pb-24 md:px-[8vw]">
        <div className="absolute bottom-24 left-4 top-0 w-px bg-line md:left-1/2" />
        <motion.div style={{ scaleY: draw }} className="absolute bottom-24 left-4 top-0 w-px origin-top bg-green md:left-1/2" />
        {HISTORY.map((h, i) => {
          const card = (
            <>
              <div className="overflow-hidden rounded-tr-[clamp(30px,5vw,70px)]">
                <img src={h.image} alt={h.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="mt-5">
                <h2 className="font-display text-[clamp(24px,2.6vw,36px)] font-light">{h.name}</h2>
                <p className="mt-2 max-w-[420px] text-[14px] text-muted">{h.text}</p>
              </div>
            </>
          )
          return (
            <li key={h.name} className="relative grid gap-6 pb-16 pl-8 md:grid-cols-2 md:gap-[8vw] md:pl-0">
              <span className="absolute left-[-5px] top-2 h-[11px] w-[11px] rounded-full border-2 border-green bg-white md:left-[calc(50%-5px)]" />
              <Reveal className={i % 2 ? 'md:order-2' : 'md:text-right'}>
                <p className="font-display text-[clamp(40px,6vw,96px)] font-light leading-none text-navy/20">{h.year}</p>
              </Reveal>
              <Reveal delay={0.1} className={i % 2 ? 'md:order-1' : ''}>
                {h.to ? (
                  <Link to={h.to} className="group block">
                    {card}
                  </Link>
                ) : (
                  <div className="group">{card}</div>
                )}
              </Reveal>
            </li>
          )
        })}
      </ol>

      <NextSection to="/service" title="Сервис для жителей" />
    </div>
  )
}
