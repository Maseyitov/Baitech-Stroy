import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Bookmark, Check, ChevronDown, Download, Eye, Share2, Sparkles } from 'lucide-react'
import { CATALOG_PATH } from '@/constants'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import type { Project } from '@/data/projects'
import type { Property } from '@/features/catalog/types'
import { bedroomsLabel, formatNumber, formatPpm } from '@/features/catalog/format'
import { COMFORT_SYSTEMS, HALL_PHOTOS, LOBBY_PHOTOS, fullPrice, lotAdvantages, lotDescription, lotViews } from '@/features/catalog/lot'
import { FloorSchematic, PlanSchematic } from '@/features/catalog/components/FloorPlan'
import Panorama from '@/features/catalog/components/Panorama'
import MenuDrawer from '@/components/layout/MenuDrawer'
import { PHOTOS } from '@/assets/photos'
import { MasterPlan, PhotoSlider, Rise } from './parts'
import { Similar } from './LotDesktop'
import type { LotActions } from './useLotActions'

type Props = { item: Property; project?: Project; similar: Property[]; actions: LotActions }
type Tab = 'plan' | 'floor' | 'genplan'

const HOUSE_TYPES = ['Вилла', 'Особняк', 'Ситихаус']

export default function LotMobile({ item, project, similar, actions }: Props) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [tab, setTab] = useState<Tab>('plan')
  const [level, setLevel] = useState(0)
  const [furniture, setFurniture] = useState(true)
  const [dims, setDims] = useState(false)
  const [view, setView] = useState(0)
  const views = useMemo(() => lotViews(item, project), [item, project])
  const house = HOUSE_TYPES.includes(item.type)

  const tabs: { value: Tab; label: string }[] = [
    { value: 'plan', label: 'Планировки' },
    ...(!house ? [{ value: 'floor' as Tab, label: 'На этаже' }] : []),
    { value: 'genplan', label: 'На генплане' },
  ]

  const back = () => {
    // Пришли из подбора — возвращаемся туда же с фильтрами, открыли по ссылке — в подбор
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1)
    else navigate(CATALOG_PATH)
  }

  const iconBtn = 'grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-surface'

  return (
    <div className="bg-surface pb-12">
      {/* Верхняя панель */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line/50 bg-white/95 px-2 backdrop-blur">
        <button type="button" onClick={back} className="flex items-center gap-2 px-2 text-[13px]">
          <ArrowLeft size={18} strokeWidth={1.5} />
          Назад
        </button>
        <div className="flex items-center">
          <button type="button" aria-label="Поделиться" onClick={actions.share} className={iconBtn}>
            {actions.copied ? <Check size={18} className="text-green" /> : <Share2 size={18} strokeWidth={1.4} />}
          </button>
          <button type="button" aria-label="Скачать презентацию" onClick={actions.presentation} className={iconBtn}>
            <Download size={18} strokeWidth={1.4} />
          </button>
          <button
            type="button"
            aria-label={actions.favorite ? 'Убрать из избранного' : 'В избранное'}
            aria-pressed={actions.favorite}
            onClick={actions.toggleFavorite}
            className={cn(iconBtn, actions.favorite && 'text-green')}
          >
            <Bookmark size={18} strokeWidth={1.4} fill={actions.favorite ? 'currentColor' : 'none'} />
          </button>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="Открыть меню" className={cn(iconBtn, 'ml-1')}>
            <span className="flex flex-col items-end gap-[5px]">
              <span className="h-px w-6 bg-navy" />
              <span className="h-px w-4 bg-navy" />
              <span className="h-px w-6 bg-navy" />
            </span>
          </button>
        </div>
      </div>
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="space-y-4 px-4 pt-4 md:px-8">
        {/* Карточка: тип, спальни, площадь, проект */}
        <Rise className="rounded-xl bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[10px] text-white">
                <Sparkles size={10} />
                {item.type}
              </span>
              {item.bedrooms > 0 && <span className="rounded-full bg-surface px-2.5 py-1 text-[10px]">{bedroomsLabel(item.bedrooms)}</span>}
              {item.reserved && <span className="rounded-full bg-navy/70 px-2.5 py-1 text-[10px] text-white">Забронировано</span>}
            </div>
            <p className="shrink-0 font-display text-[24px] font-light leading-none">
              {formatNumber(item.area)} м<sup className="text-[11px]">2</sup>
            </p>
          </div>
          <h1 className="mt-3 text-[26px] font-normal">{actions.title}</h1>
          {project && (
            <Link to={`/projects/${project.slug}`} className="font-display text-[16px] text-green">
              {project.name}
            </Link>
          )}

          {/* Планировка / этаж / генплан */}
          <div className="mt-4 grid rounded-lg bg-surface p-1" style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }} role="tablist">
            {tabs.map((t) => (
              <button
                key={t.value}
                type="button"
                role="tab"
                aria-selected={tab === t.value}
                onClick={() => setTab(t.value)}
                className="relative rounded-md py-2 text-[12px]"
              >
                {tab === t.value && <motion.span layoutId="lot-tab" className="absolute inset-0 rounded-md bg-white shadow-sm" transition={{ duration: 0.4, ease: EASE_OUT }} />}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>

          <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-lg">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${tab}-${level}-${furniture}-${dims}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className={cn('absolute inset-0', tab !== 'genplan' && 'p-2')}
              >
                {tab === 'plan' && (
                  <PlanSchematic
                    seed={item.seed}
                    levels={item.levels}
                    terrace={item.features.includes('Терраса')}
                    furniture={furniture}
                    dimensions={dims}
                    area={item.area}
                    level={item.levels > 1 ? level : undefined}
                  />
                )}
                {tab === 'floor' && <FloorSchematic seed={item.seed} />}
                {tab === 'genplan' && <MasterPlan item={item} project={project} />}
              </motion.div>
            </AnimatePresence>
          </div>

          {tab === 'plan' && (
            <div className="mt-3 space-y-2">
              {item.levels > 1 && (
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-muted">Уровень</span>
                  <div className="flex gap-1">
                    {Array.from({ length: item.levels }, (_, i) => (
                      <Chip key={i} active={level === i} onClick={() => setLevel(i)}>
                        {i + 1}
                      </Chip>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex gap-1">
                <Chip active={furniture} onClick={() => setFurniture((v) => !v)} wide>
                  С мебелью
                </Chip>
                <Chip active={dims} onClick={() => setDims((v) => !v)} wide>
                  С размерами
                </Chip>
              </div>
              <p className="text-[10px] leading-relaxed text-muted">
                Представленные планировочные решения носят иллюстративный характер. Мебель и оборудование не входят в стоимость.
              </p>
            </div>
          )}
        </Rise>

        {/* Вид из окон */}
        <Rise className="rounded-xl bg-white p-4">
          <h2 className="text-[18px] font-normal">Вид из ваших окон</h2>
          <div className="relative mt-3 h-[220px] overflow-hidden rounded-lg bg-navy-deep md:h-[320px]">
            <AnimatePresence initial={false}>
              <motion.div
                key={views[view]?.src}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                <Panorama src={views[view]?.src ?? PHOTOS.bishkek_mountains} className="h-full" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="-mx-4 mt-3 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setView(i)}
                aria-pressed={view === i}
                className={cn(
                  'w-[150px] shrink-0 snap-start overflow-hidden rounded-lg border text-left transition-colors',
                  view === i ? 'border-green' : 'border-line/60',
                )}
              >
                <span className="relative block h-[72px]">
                  <img src={v.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute inset-0 grid place-items-center bg-navy/30 text-white">
                    <Eye size={18} strokeWidth={1.5} />
                  </span>
                </span>
                <span className="block px-2 py-1.5 text-[11px] leading-tight">{v.label}</span>
              </button>
            ))}
          </div>
        </Rise>

        {/* Характеристики и цена */}
        <Rise className="rounded-xl bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-normal">Характеристики</h2>
            <span className={cn('rounded-full px-3 py-1 text-[10px]', project?.finished ? 'bg-green/15 text-green' : 'bg-surface')}>
              {project?.finished ? 'Дом сдан' : `Сдача ${project?.completion ?? ''}`}
            </span>
          </div>
          <dl className="mt-3 divide-y divide-line/50 text-[13px]">
            {[
              [item.kind === 'living' ? 'Квартира' : 'Помещение', item.number],
              item.building && ['Корпус', item.building],
              ['Этаж', item.floorsTotal > 1 ? `${item.floor} из ${item.floorsTotal}` : item.floor],
              ['Потолки', `${formatNumber(item.ceiling)} м`],
              ['Площадь', `${formatNumber(item.area)} м²`],
              item.kind === 'living' && ['Спален', item.bedrooms >= 5 ? '5+' : item.bedrooms],
              item.levels > 1 && ['Уровней', item.levels],
              ['Отделка', item.finishing ? 'С отделкой' : 'Без отделки'],
              ['Цена за м²', formatPpm(item.ppm, 'KGS')],
            ]
              .filter(Boolean)
              .map((row) => {
                const [k, v] = row as [string, ReactNode]
                return (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="text-muted">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                )
              })}
          </dl>
          <div className="mt-3 rounded-lg bg-surface p-4">
            <p className="text-[11px] text-muted">Стоимость</p>
            <p className="font-display text-[26px] leading-tight">{fullPrice(item.price)}</p>
            <p className="mt-0.5 text-[11px] text-muted">Стоимость при беспроцентной рассрочке</p>
          </div>
          <div className="mt-3 grid gap-2">
            <button type="button" onClick={actions.consult} className="rounded-lg bg-navy py-3.5 text-[13px] text-white transition-colors hover:bg-green">
              Получить консультацию
            </button>
            <button
              type="button"
              onClick={actions.book}
              disabled={item.reserved}
              className="rounded-lg border border-navy py-3.5 text-[13px] transition-colors hover:bg-navy hover:text-white disabled:opacity-50"
            >
              {item.reserved ? 'Уже забронировано' : 'Забронировать'}
            </button>
          </div>
        </Rise>

        {project && project.gallery.length > 0 && (
          <Rise>
            <PhotoSlider slides={project.gallery} title="Галерея" compact className="h-[260px] rounded-xl md:h-[380px]" />
          </Rise>
        )}

        {/* Аккордеоны */}
        <Rise className="overflow-hidden rounded-xl bg-white">
          <Accordion title="Описание" defaultOpen>
            <div className="space-y-3 text-[13px] leading-relaxed text-navy/85">
              {lotDescription(item, project).map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </Accordion>
          <Accordion title="Преимущества">
            <Bullets items={lotAdvantages(item, project)} />
          </Accordion>
          <Accordion title="Системы комфорта">
            <Bullets items={COMFORT_SYSTEMS} />
          </Accordion>
        </Rise>

        {!house && (
          <>
            <Rise>
              <PhotoSlider slides={HALL_PHOTOS} title={item.kind === 'living' ? 'Приквартирный холл' : 'Входная группа'} compact className="h-[260px] rounded-xl md:h-[380px]" />
            </Rise>
            <Rise>
              <PhotoSlider slides={LOBBY_PHOTOS} title="Лобби" compact className="h-[260px] rounded-xl md:h-[380px]" />
            </Rise>
          </>
        )}

        {similar.length > 0 && (
          <section className="pt-6">
            <Similar item={item} project={project} similar={similar} actions={actions} compact />
          </section>
        )}
      </div>
    </div>
  )
}

function Chip({ active, onClick, children, wide }: { active: boolean; onClick: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-md border px-3 py-2 text-[12px] transition-colors duration-300',
        wide && 'flex-1',
        active ? 'border-navy bg-navy text-white' : 'border-line',
      )}
    >
      {children}
    </button>
  )
}

function Accordion({ title, children, defaultOpen }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen)
  return (
    <div className="border-b border-line/50 last:border-0">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-4 text-left text-[16px]">
        {title}
        <ChevronDown size={18} className={cn('transition-transform duration-500', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-[13px]">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5">
          <Check size={14} className="mt-0.5 shrink-0 text-green" />
          {t}
        </li>
      ))}
    </ul>
  )
}
