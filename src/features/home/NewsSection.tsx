import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { NEWS, formatDate } from '@/data/news'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'

/** Три последние новости */
export default function NewsSection() {
  return (
    <section className="px-4 py-16 md:px-[8vw] md:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <LineReveal lines={['Новости']} className="text-[clamp(30px,4vw,56px)]" />
        <Link to="/news" className="inline-flex items-center gap-2 text-[13px] hover:text-green">
          Все новости <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
        {NEWS.slice(0, 3).map((n, i) => (
          <Reveal key={n.slug} delay={i * 0.1}>
            <Link to={`/news/${n.slug}`} className="group block">
              <div className="overflow-hidden rounded-tr-[48px]">
                <img src={n.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <p className="mt-4 text-[12px] text-muted">{formatDate(n.date)}</p>
              <h3 className="mt-1 text-[20px] normal-case transition-colors group-hover:text-blue">{n.title}</h3>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
