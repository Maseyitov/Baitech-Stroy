import { lazy, Suspense, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { AnimatePresence, motion } from 'motion/react'
import { LayoutGrid, Map } from 'lucide-react'
import { COMPANY } from '@/constants'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import { PROJECTS, type Project } from '@/data/projects'
import SplitTitle from '@/components/motion/SplitTitle'
import Reveal from '@/components/motion/Reveal'
import NextSection from '@/components/layout/NextSection'
import ProjectCard from '@/features/projects/ProjectCard'

// Карта тяжёлая (Leaflet) — грузим, только когда её открыли
const PinMap = lazy(() => import('@/components/ui/PinMap'))

type Filter = 'all' | 'building' | 'ready' | 'presale' | 'commercial'

const FILTERS: { value: Filter; label: string; test: (p: Project) => boolean }[] = [
  { value: 'all', label: 'Все', test: () => true },
  { value: 'building', label: 'Строятся', test: (p) => p.status === 'building' },
  { value: 'ready', label: 'Сданы', test: (p) => p.status === 'ready' },
  { value: 'presale', label: 'Старт продаж', test: (p) => p.status === 'presale' },
  { value: 'commercial', label: 'Коммерция', test: (p) => p.segment === 'Коммерция' },
]

/** Портфолио проектов: фильтр по статусу, плитка или карта. */
export default function Projects() {
  const [filter, setFilter] = useState<Filter>('all')
  const [view, setView] = useState<'grid' | 'map'>('grid')
  const list = useMemo(() => PROJECTS.filter(FILTERS.find((f) => f.value === filter)!.test), [filter])
  const pins = useMemo(() => list.map((p) => ({ id: p.slug, name: p.name, coords: p.coords, color: p.color, to: `/projects/${p.slug}` })), [list])

  return (
    <div>
      <Helmet>
        <title>Портфолио проектов — {COMPANY.name}</title>
        <meta name="description" content="Жилые комплексы, клубные дома, виллы и бизнес-центры BAITECH в Бишкеке и на Иссык-Куле." />
      </Helmet>

      <header className="px-4 pb-8 pt-14 md:px-[8vw] md:pt-24">
        <SplitTitle className="text-[clamp(36px,6vw,84px)]">Портфолио проектов</SplitTitle>
        <Reveal delay={0.5} className="mt-6 max-w-[560px] text-[14px] leading-relaxed">
          <p>
            Каждый дом BAITECH — со своей идеей и характером. Объединяет их одно: надёжность, продуманные детали и
            забота о жителях после сдачи.
          </p>
        </Reveal>
      </header>

      <div className="sticky top-[60px] z-20 flex flex-wrap items-center justify-between gap-3 bg-white/95 px-4 py-3 backdrop-blur md:px-[8vw]">
        <div className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]" role="group" aria-label="Фильтр проектов">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-[12px] transition-colors',
                filter === f.value ? 'border-navy bg-navy text-white' : 'border-line hover:border-navy',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5" role="group" aria-label="Вид">
          {([['grid', 'Плитка', LayoutGrid], ['map', 'На карте', Map]] as const).map(([v, label, Icon]) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] transition-colors',
                view === v ? 'border-navy bg-navy text-white' : 'border-line hover:border-navy',
              )}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'map' ? (
          <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-4 py-6 md:px-[3vw]">
            <Suspense fallback={<div className="h-[70vh] animate-pulse rounded-2xl bg-surface" />}>
              <PinMap pins={pins} label="Карта проектов" className="h-[70vh] min-h-[420px] overflow-hidden rounded-2xl" />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div key={'grid' + filter} className="grid gap-x-[4vw] gap-y-14 px-4 py-10 md:grid-cols-2 md:px-[3vw] md:py-14">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: Math.min(i, 4) * 0.08 }}
                // Каждый третий проект — на всю ширину, как акцент
                className={cn(i % 3 === 0 && 'md:col-span-2', i % 3 === 2 && 'md:mt-24')}
              >
                <ProjectCard project={p} large={i % 3 === 0} />
              </motion.div>
            ))}
            {list.length === 0 && <p className="py-20 text-center text-muted md:col-span-2">В этой категории пока нет проектов</p>}
          </motion.div>
        )}
      </AnimatePresence>

      <NextSection to="/podbor" title="Выбор недвижимости" />
    </div>
  )
}
