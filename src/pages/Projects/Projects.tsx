import { lazy, Suspense, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, List, Map as MapIcon } from 'lucide-react'
import { COMPANY } from '@/constants'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import { PROJECTS, type Project } from '@/data/projects'

// Карта тяжёлая (Leaflet) — отдельный кусок кода
const PinMap = lazy(() => import('@/components/ui/PinMap'))

type Tab = 'selling' | 'soon' | 'managed' | 'all'

// Вкладки как у Sminex: продаём / скоро в продаже / управляем / все проекты
const TABS: { value: Tab; label: string; test: (p: Project) => boolean }[] = [
  { value: 'selling', label: 'Продаём', test: (p) => p.status !== 'presale' },
  { value: 'soon', label: 'Скоро в продаже', test: (p) => p.status === 'presale' },
  { value: 'managed', label: 'Управляем', test: (p) => p.status === 'ready' },
  { value: 'all', label: 'Все проекты', test: () => true },
]

const badge = (p: Project) =>
  p.status === 'ready' ? (p.segment === 'Коммерция' ? 'Продаём помещения' : 'Дом сдан') : p.status === 'presale' ? 'Скоро старт продаж' : `Строится · ${p.completion}`

/** Портфолио проектов: слева карточки по вкладкам, справа карта с метками, как у Sminex */
export default function Projects() {
  const [tab, setTab] = useState<Tab>('selling')
  const [hover, setHover] = useState<string | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [mobileMap, setMobileMap] = useState(false)

  const list = useMemo(() => PROJECTS.filter(TABS.find((t) => t.value === tab)!.test), [tab])
  const pins = useMemo(() => list.map((p) => ({ id: p.slug, name: p.name, coords: p.coords, color: p.color, to: `/projects/${p.slug}` })), [list])

  const map = (className: string) => (
    <Suspense fallback={<div className={cn('animate-pulse bg-surface', className)} />}>
      <PinMap pins={pins} variant="letter" activeId={hover} onHover={setHover} label="Проекты на карте" zoom={12} className={className} />
    </Suspense>
  )

  return (
    <div>
      <Helmet>
        <title>Проекты — {COMPANY.name}</title>
        <meta name="description" content="Жилые комплексы, клубные дома, виллы и бизнес-центры BAITECH в Бишкеке и на Иссык-Куле." />
      </Helmet>
      <h1 className="sr-only">Проекты BAITECH</h1>

      <div className="flex items-start">
        {/* Список */}
        <div
          className={cn(
            'min-w-0 shrink-0 basis-full overflow-hidden transition-[flex-basis,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:basis-[62%]',
            expanded && 'lg:basis-0 lg:opacity-0',
          )}
        >
          <div className="w-full px-4 pb-16 md:px-[2.5vw] lg:w-[62vw] lg:max-w-none">
            {/* Вкладки */}
            <div className="flex flex-col-reverse items-end border-b border-line/60 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div role="tablist" aria-label="Проекты" className="-mb-px flex w-full gap-6 overflow-x-auto pt-3 [scrollbar-width:none] sm:w-auto sm:pt-5 md:gap-8">
                {TABS.map((t) => {
                  const on = t.value === tab
                  return (
                    <button
                      key={t.value}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setTab(t.value)}
                      className={cn('relative shrink-0 pb-3 text-[12px] transition-colors', on ? 'text-navy' : 'text-muted hover:text-navy')}
                    >
                      {t.label} · {PROJECTS.filter(t.test).length}
                      {on && <motion.span layoutId="projects-tab" className="absolute inset-x-0 -bottom-px h-[2px] bg-navy" />}
                    </button>
                  )
                })}
              </div>
              <button
                type="button"
                onClick={() => setMobileMap((v) => !v)}
                className="mb-2 mt-4 inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-3.5 py-2 text-[12px] lg:hidden"
              >
                {mobileMap ? <List size={14} /> : <MapIcon size={14} />}
                {mobileMap ? 'Списком' : 'На карте'}
              </button>
            </div>

            {mobileMap ? (
              <div className="mt-5 lg:hidden">{map('h-[70svh] min-h-[420px] overflow-hidden rounded-xl')}</div>
            ) : null}

            <AnimatePresence mode="wait">
              <motion.ul
                key={tab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className={cn('mt-10 grid gap-x-3 gap-y-14 sm:grid-cols-2 md:mt-14', mobileMap && 'hidden lg:grid')}
              >
                {list.map((p, i) => (
                  <motion.li
                    key={p.slug}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: Math.min(i, 5) * 0.07 }}
                  >
                    <Card project={p} active={hover === p.slug} onHover={setHover} />
                  </motion.li>
                ))}
                {list.length === 0 && <li className="py-20 text-center text-muted sm:col-span-2">В этой категории пока нет проектов</li>}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>

        {/* Карта: прилипает справа, разворачивается на весь экран */}
        <div className="sticky top-[60px] hidden h-[calc(100svh-60px)] flex-1 lg:block">
          {map('h-full w-full')}
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="absolute left-5 top-5 z-[500] inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-[12px] shadow-[0_6px_24px_rgba(14,46,91,0.15)] transition-colors hover:bg-navy hover:text-white"
          >
            {expanded ? <ArrowRight size={16} strokeWidth={1.4} /> : <ArrowLeft size={16} strokeWidth={1.4} />}
            {expanded ? 'Свернуть карту' : 'Развернуть карту'}
          </button>
        </div>
      </div>
    </div>
  )
}

/** Карточка как у Sminex: фото с названием-логотипом, бейдж на краю, слоган и адрес по центру */
function Card({ project: p, active, onHover }: { project: Project; active: boolean; onHover: (id: string | null) => void }) {
  const photos = [p.image, ...p.gallery.map((g) => g.src)].slice(0, 3)
  const [shown, setShown] = useState(0)

  return (
    <Link
      to={`/projects/${p.slug}`}
      onMouseEnter={() => onHover(p.slug)}
      onMouseLeave={() => {
        onHover(null)
        setShown(0)
      }}
      className="group block text-center"
    >
      <div className="relative">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[4px] bg-navy-deep">
          <AnimatePresence initial={false}>
            <motion.img
              key={photos[shown]}
              src={photos[shown]}
              alt={p.name}
              loading="lazy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, scale: active ? 1.04 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.5 }, scale: { duration: 1.2, ease: EASE_OUT } }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-navy-deep/35 transition-colors duration-500 group-hover:bg-navy-deep/45" />

          {/* Точки-переключатели фото, листаются движением мыши по карточке */}
          <div className="absolute inset-x-0 top-3 flex justify-center gap-1.5">
            {photos.map((src, i) => (
              <span key={src + i} className={cn('h-1 w-1 rounded-full transition-colors', i === shown ? 'bg-white' : 'bg-white/45')} />
            ))}
          </div>
          <div className="absolute inset-0 flex">
            {photos.map((src, i) => (
              <span key={src + i} className="h-full flex-1" onMouseEnter={() => setShown(i)} />
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-white">
            <p className="font-display text-[clamp(26px,2.6vw,42px)] font-light uppercase leading-none tracking-[0.06em]">{p.name}</p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-white/85">{p.format}</p>
          </div>
        </div>
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 whitespace-nowrap rounded-full bg-[#e2ece6] px-3 py-1 text-[11px] text-navy">
          {badge(p)}
        </span>
      </div>
      <p className="mx-auto mt-6 max-w-[400px] text-[13px] font-medium uppercase leading-snug tracking-[0.02em] transition-colors group-hover:text-green">
        {p.tagline}
      </p>
      <p className="mt-3 text-[12px] text-muted">{p.address}</p>
      <span className={cn('mx-auto mt-5 block h-px bg-navy transition-all duration-500', active ? 'w-16 bg-green' : 'w-8')} />
    </Link>
  )
}
