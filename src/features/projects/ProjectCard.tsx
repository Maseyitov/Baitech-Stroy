import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { STATUS_LABEL, type Project } from '@/data/projects'

/** Карточка проекта: большое фото, при наведении приближается; название, адрес, срок. */
export default function ProjectCard({ project: p, large }: { project: Project; large?: boolean }) {
  return (
    <Link to={`/projects/${p.slug}`} className="group block">
      <div className={cn('relative overflow-hidden rounded-tr-[clamp(40px,6vw,90px)] bg-navy', large ? 'aspect-[16/9]' : 'aspect-[4/3]')}>
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px]">{STATUS_LABEL[p.status]}</span>
        <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-navy opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:rotate-45">
          <ArrowUpRight size={18} strokeWidth={1.5} />
        </span>
        <div className="absolute inset-x-5 bottom-5 text-white">
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/80">
            {p.segment} · {p.format}
          </p>
          <h2 className={cn('mt-1 font-display font-light', large ? 'text-[clamp(28px,4vw,52px)]' : 'text-[clamp(24px,2.6vw,34px)]')}>{p.name}</h2>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="max-w-[460px] text-[13px] leading-relaxed">{p.tagline}</p>
        <p className="text-[12px] text-muted">
          {p.address} · {p.completion}
        </p>
      </div>
    </Link>
  )
}
