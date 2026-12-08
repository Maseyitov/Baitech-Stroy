import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowUpRight } from 'lucide-react'
import { COMPANY } from '@/constants'
import { COLLECTIONS } from '@/data/collection'
import { PROPERTIES } from '@/features/catalog/data'
import { plural } from '@/features/catalog/format'
import SplitTitle from '@/components/motion/SplitTitle'
import Reveal from '@/components/motion/Reveal'
import StackCards from '@/components/sections/StackCards'
import NextSection from '@/components/layout/NextSection'

const available = (types: string[]) => PROPERTIES.filter((p) => types.includes(p.type) && !p.reserved).length

/** Коллекция: особые форматы жилья стопкой полноэкранных карточек */
export default function Collection() {
  return (
    <div>
      <Helmet>
        <title>Коллекция — {COMPANY.name}</title>
        <meta name="description" content="Пентхаусы, виллы, ситихаусы и двухуровневые квартиры BAITECH." />
      </Helmet>

      <header className="px-4 pb-12 pt-14 md:px-[8vw] md:pb-16 md:pt-24">
        <SplitTitle className="text-[clamp(40px,7vw,100px)]">Коллекция</SplitTitle>
        <Reveal delay={0.5} className="mt-6 max-w-[520px] text-[14px] leading-relaxed">
          <p>Редкие форматы, которых в каждом доме — единицы. Для тех, кто выбирает не квартиру, а образ жизни.</p>
        </Reveal>
      </header>

      <StackCards>
        {COLLECTIONS.map((c, i) => {
          const n = available(c.types)
          return (
            <Link key={c.slug} to={`/collection/${c.slug}`} className="group block h-full bg-navy text-white">
              <img
                src={c.image}
                alt={c.title}
                loading={i ? 'lazy' : 'eager'}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-navy-deep/30" />
              <span className="absolute left-5 top-5 font-display text-[14px] text-white/80 md:left-10 md:top-10">
                0{i + 1} / 0{COLLECTIONS.length}
              </span>
              <div className="absolute inset-x-5 bottom-6 flex flex-wrap items-end justify-between gap-6 md:inset-x-10 md:bottom-10">
                <div className="max-w-[640px]">
                  <p className="text-[12px] uppercase tracking-[0.18em] text-white/80">{c.short}</p>
                  <h2 className="mt-2 font-display text-[clamp(34px,6vw,88px)] font-light leading-none">{c.title}</h2>
                  <p className="mt-4 text-[14px] text-white/90">{c.lead}</p>
                </div>
                <span className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-[13px] text-navy transition-colors group-hover:bg-green group-hover:text-white">
                  {n} {plural(n, ['предложение', 'предложения', 'предложений'])}
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          )
        })}
      </StackCards>

      <NextSection to="/commercial" title="Коммерческая недвижимость" />
    </div>
  )
}
