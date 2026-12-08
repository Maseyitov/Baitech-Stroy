import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { AnimatePresence, motion } from 'motion/react'
import { COMPANY } from '@/constants'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import { NEWS, formatDate, type News as Item } from '@/data/news'
import PageHeader from '@/components/sections/PageHeader'
import NextSection from '@/components/layout/NextSection'

const CATS = ['Все', ...new Set(NEWS.map((n) => n.category))]

/** Новости: первая — крупно, остальные плиткой, фильтр по рубрике */
export default function News() {
  const [cat, setCat] = useState('Все')
  const list = NEWS.filter((n) => cat === 'Все' || n.category === cat)
  const [first, ...rest] = list

  return (
    <div>
      <Helmet>
        <title>Новости — {COMPANY.name}</title>
      </Helmet>
      <PageHeader title="Новости" />

      <div className="flex flex-wrap gap-1.5 px-4 md:px-[8vw]" role="group" aria-label="Рубрика">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn('rounded-full border px-4 py-2 text-[12px] transition-colors', cat === c ? 'border-navy bg-navy text-white' : 'border-line hover:border-navy')}
          >
            {c}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cat} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }} className="px-4 py-10 md:px-[3vw] md:py-14">
          {first && <NewsCard n={first} large />}
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((n) => (
              <NewsCard key={n.slug} n={n} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <NextSection to="/brokers" title="Брокерам" />
    </div>
  )
}

function NewsCard({ n, large }: { n: Item; large?: boolean }) {
  return (
    <Link to={`/news/${n.slug}`} className={cn('group block', large && 'md:grid md:grid-cols-[1.5fr_1fr] md:items-end md:gap-[4vw]')}>
      <div className={cn('overflow-hidden bg-navy', large ? 'rounded-tr-[clamp(40px,6vw,90px)]' : 'rounded-tr-[48px]')}>
        <img src={n.image} alt="" loading={large ? 'eager' : 'lazy'} className={cn('w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105', large ? 'aspect-[16/9]' : 'aspect-[4/3]')} />
      </div>
      <div className="mt-5">
        <p className="text-[12px] text-muted">
          {formatDate(n.date)} · <span className="text-green">{n.category}</span>
        </p>
        <h2 className={cn('mt-2 font-display font-light normal-case transition-colors group-hover:text-blue', large ? 'text-[clamp(28px,3.4vw,48px)] leading-tight' : 'text-[22px]')}>{n.title}</h2>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">{n.lead}</p>
      </div>
    </Link>
  )
}
