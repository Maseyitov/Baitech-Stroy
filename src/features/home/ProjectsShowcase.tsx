import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, STATUS_LABEL } from '@/data/projects'
import LineReveal from '@/components/motion/LineReveal'
import HorizontalScroll from '@/components/sections/HorizontalScroll'

/** Лента проектов: на компьютере едет вбок при прокрутке, на телефоне листается пальцем */
export default function ProjectsShowcase() {
  return (
    <HorizontalScroll
      title={
        <div className="flex flex-wrap items-end justify-between gap-6">
          <LineReveal lines={['Наши', 'проекты']} className="text-[clamp(30px,4vw,56px)]" />
          <Link to="/projects" className="inline-flex items-center gap-2 text-[13px] hover:text-green">
            Все проекты <ArrowUpRight size={15} />
          </Link>
        </div>
      }
    >
      {PROJECTS.map((p) => (
        <Link
          key={p.slug}
          to={`/projects/${p.slug}`}
          className="group relative block h-[60vh] max-h-[560px] w-[80vw] shrink-0 snap-start overflow-hidden rounded-tr-[clamp(40px,6vw,90px)] bg-navy text-white md:w-[38vw]"
        >
          <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] text-navy">{STATUS_LABEL[p.status]}</span>
          <div className="absolute inset-x-6 bottom-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-white/80">{p.segment} · {p.district}</p>
            <p className="mt-1 font-display text-[clamp(26px,2.6vw,38px)] font-light uppercase">{p.name}</p>
          </div>
        </Link>
      ))}
    </HorizontalScroll>
  )
}
