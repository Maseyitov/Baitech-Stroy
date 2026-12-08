import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Bookmark, Check, ChevronDown, ChevronLeft, Download, Hourglass, Phone, Share2, SlidersHorizontal } from 'lucide-react'
import { CATALOG_PATH, COMPANY } from '@/constants'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import type { Project } from '@/data/projects'
import type { Property } from '@/features/catalog/types'
import { formatNumber, plural } from '@/features/catalog/format'
import {
  COMFORT_SYSTEMS,
  HALL_PHOTOS,
  LOBBY_PHOTOS,
  fullPrice,
  lotAdvantages,
  lotDescription,
  lotHeadline,
  lotViews,
} from '@/features/catalog/lot'
import { FloorSchematic, PlanSchematic } from '@/features/catalog/components/FloorPlan'
import Panorama from '@/features/catalog/components/Panorama'
import PropertyCard from '@/features/catalog/components/PropertyCard'
import { useCompare, useFavorites } from '@/features/catalog/useFavorites'
import { scrollToTarget, useLenis } from '@/components/motion/lenisContext'
import MenuDrawer from '@/components/layout/MenuDrawer'
import { PHOTOS } from '@/assets/photos'
import { Fact, MasterPlan, PhotoSlider, Rise, ToggleChip } from './parts'
import type { LotActions } from './useLotActions'

/** Высота двухстрочной шапки */
const BAR = 96
const HOUSE_TYPES = ['Вилла', 'Особняк', 'Ситихаус']
/** Длительность перелистывания секции, мс */
const SNAP_MS = 1300
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

type Props = { item: Property; project?: Project; similar: Property[]; actions: LotActions }
type PlanState = { furniture: boolean; dims: boolean; level?: number }

export default function LotDesktop({ item, project, similar, actions }: Props) {
  const lenis = useLenis()
  const [menuOpen, setMenuOpen] = useState(false)
  const [view, setView] = useState(0)
  const [plan, setPlan] = useState<PlanState>({ furniture: true, dims: false })
  const views = useMemo(() => lotViews(item, project), [item, project])
  const house = HOUSE_TYPES.includes(item.type)

  const sections = useMemo(
    () =>
      [
        { id: 'video', label: 'Обзор' },
        { id: 'views', label: 'Виды из окон' },
        { id: 'plans', label: 'Планировки' },
        { id: 'gallery', label: 'Галерея' },
        { id: 'genplan', label: 'На генплане' },
        !house && { id: 'floor', label: 'На этаже' },
        { id: 'about', label: 'Описание' },
        !house && { id: 'hall', label: item.kind === 'living' ? 'Приквартирный холл' : 'Входная группа' },
        !house && { id: 'lobby', label: 'Лобби' },
        similar.length > 0 && { id: 'similar', label: 'Похожие' },
      ].filter(Boolean) as { id: string; label: string }[],
    [house, item.kind, similar.length],
  )

  // Активный пункт меню — секция, верх которой прошёл 40% экрана
  const [active, setActive] = useState('video')
  const lockUntil = useRef(0)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      if (Date.now() < lockUntil.current) return
      const line = BAR + window.innerHeight * 0.4
      let current = sections[0].id
      for (const s of sections) {
        const el = document.getElementById(`lot-${s.id}`)
        if (el && el.getBoundingClientRect().top <= line) current = s.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [sections])

  // Пока страница едет к выбранной секции, меню не «перещёлкивает» промежуточные пункты
  const goTo = (id: string) => {
    setActive(id)
    lockUntil.current = Date.now() + 1400
    scrollToTarget(lenis, `#lot-${id}`, -BAR)
  }

  /*
   * Постраничная прокрутка, как у Sminex: лёгкое движение колесом или тачпадом —
   * и страница сама доезжает до следующей секции. Высокие секции (описание, похожие)
   * сначала прокручиваются как обычно, а на своей границе передают ход следующей.
   */
  useEffect(() => {
    let busyUntil = 0
    let lastWheel = 0
    let settling = false

    const nodes = () => sections.map((s) => document.getElementById(`lot-${s.id}`)).filter(Boolean) as HTMLElement[]

    const scrollToY = (y: number, id: string) => {
      setActive(id)
      lockUntil.current = Date.now() + SNAP_MS + 150
      busyUntil = Date.now() + SNAP_MS
      // Мягкий разгон и мягкое торможение — переход без рывка в начале
      if (lenis) lenis.scrollTo(y, { duration: SNAP_MS / 1000, easing: easeInOutCubic, lock: true, force: true })
      else window.scrollTo({ top: y, behavior: 'smooth' })
    }

    /** true — шаг сделан сами; false — пусть страница прокрутится обычным образом */
    const step = (dir: 1 | -1): boolean => {
      const list = nodes()
      const viewBottom = window.innerHeight
      // Текущая секция — последняя, чей верх выше середины экрана
      const mid = BAR + (viewBottom - BAR) / 2
      let i = 0
      list.forEach((el, n) => {
        if (el.getBoundingClientRect().top <= mid) i = n
      })
      const cur = list[i].getBoundingClientRect()
      if (dir === 1 && cur.bottom > viewBottom + 4) {
        // Внутри высокой секции: докручиваем обычным скроллом до её низа
        if (cur.height > viewBottom - BAR + 8) return false
      }
      if (dir === -1 && cur.top < BAR - 4) {
        if (cur.height > viewBottom - BAR + 8) return false
      }
      const target = list[i + dir]
      if (!target) return false
      const r = target.getBoundingClientRect()
      const tall = r.height > viewBottom - BAR + 8
      // Вверх в высокую секцию — встаём на её нижний край, а не на верх
      const y = dir === -1 && tall ? window.scrollY + r.bottom - viewBottom : window.scrollY + r.top - BAR
      scrollToY(y, sections[sections.findIndex((s) => `lot-${s.id}` === target.id)].id)
      return true
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return
      // Колесо над боковым меню или окном — не трогаем
      if ((e.target as HTMLElement).closest('aside, [role="dialog"]')) return
      const now = Date.now()
      const gap = now - lastWheel
      lastWheel = now
      const dir = e.deltaY > 0 ? 1 : -1
      // Пока едем — и пока не закончился хвост инерции того же жеста (без паузы между событиями) — гасим колесо
      if (now < busyUntil || (settling && gap < 160)) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      settling = false
      if (step(dir)) {
        settling = true
        e.preventDefault()
        e.stopPropagation()
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea, select, [role="dialog"]')) return
      const dir = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey) ? 1 : e.key === 'ArrowUp' || e.key === 'PageUp' ? -1 : 0
      if (!dir || Date.now() < busyUntil) return
      if (step(dir)) e.preventDefault()
    }

    // capture — раньше Lenis, чтобы он не успел прокрутить страницу сам
    window.addEventListener('wheel', onWheel, { passive: false, capture: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true })
      window.removeEventListener('keydown', onKey)
    }
  }, [sections, lenis])

  const gallery = useMemo(
    () => [
      ...(project?.gallery ?? []),
      ...(item.kind === 'living'
        ? [
            { src: PHOTOS.living, caption: 'Гостиная с панорамными окнами' },
            { src: PHOTOS.kitchen, caption: 'Кухня-столовая' },
            { src: PHOTOS.bedroom_1, caption: 'Мастер-спальня' },
          ]
        : []),
    ],
    [project, item.kind],
  )

  const fixed = (
    <>
      <TopBar item={item} project={project} actions={actions} onMenu={() => setMenuOpen(true)} />
      <Sidebar
        sections={sections}
        active={active}
        onSelect={goTo}
        item={item}
        views={views.map((v) => v.label)}
        view={view}
        onView={(i) => {
          setView(i)
          goTo('views')
        }}
        plan={plan}
        onPlan={setPlan}
        actions={actions}
      />
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )

  // Текущая секция в полном масштабе, соседние чуть приближены и притушены — при перелистывании появляется глубина
  const screen = (id: string) =>
    cn('lot-screen relative h-[calc(100svh-96px)] min-h-[600px] overflow-hidden', active === id && 'is-current')

  return (
    <div style={{ paddingTop: BAR }} className="ml-[260px] bg-white">
      {createPortal(fixed, document.body)}

      {/* Видео */}
      <section id="lot-video" className={cn(screen('video'), 'overflow-hidden bg-navy-deep text-white')}>
        {/* Медленное «киношное» приближение интерьера. Обёртка — чтобы эффект глубины секции и зум фото не мешали друг другу */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.img
            src={item.kind === 'living' ? PHOTOS.living : (project?.image ?? PHOTOS.lobby)}
            alt=""
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 14, ease: 'linear' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-navy-deep/45" />
        </div>
        <div className="relative flex h-full flex-col items-center justify-center px-10 pt-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.25 }}
            className="max-w-[880px] font-display text-[clamp(34px,3.6vw,58px)] font-light uppercase leading-[1.08] text-white"
          >
            {lotHeadline(item)}
          </motion.h1>
          <motion.button
            type="button"
            onClick={() => goTo('about')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="group absolute bottom-10 flex flex-col items-center gap-1 text-[12px] uppercase tracking-[0.18em] text-white/85 hover:text-white"
          >
            Подробнее
            <ChevronDown size={18} className="transition-transform duration-500 group-hover:translate-y-1" />
          </motion.button>
        </div>
      </section>

      {/* Виды из окон */}
      <section id="lot-views" className={cn(screen('views'), 'overflow-hidden bg-navy-deep')}>
        <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={views[view]?.src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className="absolute inset-0"
          >
            <Panorama src={views[view]?.src ?? PHOTOS.bishkek_mountains} className="h-full" />
          </motion.div>
        </AnimatePresence>
        </div>
        <p className="pointer-events-none absolute right-8 top-6 text-[13px] text-white drop-shadow">
          {views[view]?.label} · {item.floor} этаж
        </p>
      </section>

      {/* Планировки */}
      <section id="lot-plans" className={cn(screen('plans'), 'flex items-center justify-center bg-white px-16 py-14')}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${plan.level}-${plan.furniture}-${plan.dims}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="h-full w-full max-w-[1100px]"
          >
            {item.plans?.[plan.level ?? 0] ? (
              <img src={item.plans[plan.level ?? 0]} alt={`Планировка ${actions.title}`} className="h-full w-full object-contain" />
            ) : (
              <PlanSchematic
                seed={item.seed}
                levels={item.levels}
                terrace={item.features.includes('Терраса')}
                furniture={plan.furniture}
                dimensions={plan.dims}
                area={item.area}
                level={plan.level}
              />
            )}
          </motion.div>
        </AnimatePresence>
        {item.levels > 1 && (
          <div className="absolute right-8 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2">
            {Array.from({ length: item.levels }, (_, i) => item.levels - 1 - i).map((lv) => (
              <button
                key={lv}
                type="button"
                aria-label={`Уровень ${lv + 1}`}
                onClick={() => setPlan((p) => ({ ...p, level: p.level === lv ? undefined : lv }))}
                className={cn(
                  'font-display text-[26px] font-light leading-none transition-colors duration-300',
                  plan.level === lv ? 'text-green' : 'text-green/40 hover:text-green',
                )}
              >
                {lv + 1}
              </button>
            ))}
            <span className="mt-1 h-8 w-px bg-green/40" />
          </div>
        )}
        <p className="absolute bottom-6 left-8 text-[12px] text-muted">
          {formatNumber(item.area)} м² · потолки {formatNumber(item.ceiling)} м
          {item.levels > 1 && ` · ${item.levels} ${plural(item.levels, ['уровень', 'уровня', 'уровней'])}`}
        </p>
      </section>

      {/* Галерея */}
      <section id="lot-gallery" className={screen('gallery')}>
        <PhotoSlider slides={gallery} className="h-full" />
      </section>

      {/* На генплане */}
      <section id="lot-genplan" className={cn(screen('genplan'), 'overflow-hidden')}>
        <MasterPlan item={item} project={project} />
        <p className="absolute right-8 top-6 rounded-full bg-white/90 px-4 py-2 text-[12px] backdrop-blur">{project?.address}</p>
      </section>

      {/* На этаже */}
      {!house && (
        <section id="lot-floor" className={cn(screen('floor'), 'flex bg-white')}>
          <div className="flex w-[60px] shrink-0 items-center justify-center border-r border-line/60">
            <span className="-rotate-90 whitespace-nowrap text-[12px] text-muted">Этаж {item.floor}</span>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-16 py-16">
            <p className="absolute right-8 top-6 font-display text-[22px] font-light uppercase">
              {item.kind === 'living' ? 'Квартира' : 'Помещение'} {item.number}
            </p>
            <Rise className="h-full w-full max-w-[1000px]">
              <FloorSchematic seed={item.seed} label={false} />
            </Rise>
          </div>
        </section>
      )}

      {/* Описание */}
      <section id="lot-about" className="bg-navy px-10 py-16 text-white xl:px-14">
        <AboutBlock item={item} project={project} actions={actions} />
      </section>

      {!house && (
        <>
          <section id="lot-hall" className={screen('hall')}>
            <PhotoSlider slides={HALL_PHOTOS} title={item.kind === 'living' ? 'Приквартирный холл' : 'Входная группа'} className="h-full" />
          </section>
          <section id="lot-lobby" className={screen('lobby')}>
            <PhotoSlider slides={LOBBY_PHOTOS} title="Лобби" className="h-full" />
          </section>
        </>
      )}

      {similar.length > 0 && (
        <section id="lot-similar" className="bg-surface px-10 py-16 xl:px-14">
          <Similar item={item} project={project} similar={similar} actions={actions} />
        </section>
      )}
    </div>
  )
}

/* ---------- Шапка ---------- */

function TopBar({ item, project, actions, onMenu }: { item: Property; project?: Project; actions: LotActions; onMenu: () => void }) {
  const barBtn = 'flex items-center gap-2 whitespace-nowrap text-[12px] text-white/85 transition-colors hover:text-white'
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-navy text-white" style={{ height: BAR }}>
      {/* Строка 1: меню, крошки | рассрочка, избранное, телефон */}
      <div className="flex h-12 items-center justify-between border-b border-white/10 pl-4 pr-8">
        <div className="flex min-w-0 items-center gap-5">
          <button type="button" onClick={onMenu} aria-label="Открыть меню" className="group grid h-10 w-10 shrink-0 place-items-center">
            <span className="flex flex-col items-start gap-[5px]">
              <span className="h-px w-7 bg-white transition-all duration-300 group-hover:bg-green-light" />
              <span className="h-px w-5 bg-white transition-all duration-300 group-hover:w-7 group-hover:bg-green-light" />
              <span className="h-px w-3 bg-white transition-all duration-300 group-hover:w-7 group-hover:bg-green-light" />
            </span>
          </button>
          <nav aria-label="Хлебные крошки" className="hidden min-w-0 truncate text-[11px] text-white/60 xl:block xl:max-w-[calc(50vw-260px)]">
            <Link to="/" className="hover:text-white">Baitech</Link>
            <span className="mx-1.5">·</span>
            <Link to={CATALOG_PATH} className="hover:text-white">Выбор недвижимости</Link>
            {project && (
              <>
                <span className="mx-1.5">·</span>
                <Link to={`/projects/${project.slug}`} className="hover:text-white">{project.name}</Link>
              </>
            )}
            <span className="mx-1.5">·</span>
            <span className="text-white">{actions.title}</span>
          </nav>
        </div>
        <div className="flex items-center gap-7">
          <button type="button" onClick={actions.installment} className={barBtn}>
            <Hourglass size={15} strokeWidth={1.4} />
            <span className="hidden xl:inline">Купить в рассрочку</span>
          </button>
          <Link to={`${CATALOG_PATH}/favorite`} aria-label="Избранное" className={cn(barBtn, 'relative')}>
            <Bookmark size={16} strokeWidth={1.4} />
            {actions.favoritesCount > 0 && (
              <span className="absolute -right-2.5 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-green px-1 text-[9px] text-white">
                {actions.favoritesCount}
              </span>
            )}
          </Link>
          <a href={COMPANY.phoneHref} className="text-[13px] hover:text-green-light">{COMPANY.phone}</a>
        </div>
      </div>

      {/* Строка 2: этаж, консультация, презентация | параметры, избранное, поделиться */}
      <div className="flex h-12 items-center justify-between pl-6 pr-8">
        <div className="flex items-center gap-7">
          <Link to={actions.links.floor} className={barBtn}>
            <ChevronLeft size={15} />
            {item.floor}-й этаж
          </Link>
          <button type="button" onClick={actions.consult} className={barBtn}>
            <Phone size={14} strokeWidth={1.4} />
            <span className="hidden xl:inline">Получить консультацию</span>
          </button>
          <button type="button" onClick={actions.presentation} className={barBtn}>
            <Download size={14} strokeWidth={1.4} />
            <span className="hidden xl:inline">Скачать презентацию</span>
          </button>
        </div>
        <div className="flex items-center gap-7">
          <Link to={actions.links.params} className={barBtn}>
            <SlidersHorizontal size={14} strokeWidth={1.4} />
            <span className="hidden xl:inline">По параметрам</span>
          </Link>
          <button type="button" onClick={actions.toggleFavorite} aria-pressed={actions.favorite} className={cn(barBtn, actions.favorite && 'text-green-light')}>
            <Bookmark size={14} strokeWidth={1.4} fill={actions.favorite ? 'currentColor' : 'none'} />
            <span className="hidden xl:inline">{actions.favorite ? 'В избранном' : 'В избранное'}</span>
          </button>
          <button type="button" onClick={actions.share} className={barBtn}>
            {actions.copied ? <Check size={14} /> : <Share2 size={14} strokeWidth={1.4} />}
            <span className="hidden xl:inline">{actions.copied ? 'Ссылка скопирована' : 'Поделиться'}</span>
          </button>
        </div>
      </div>

      {/* Карточка по центру, свисает под шапку */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 }}
        className="absolute left-1/2 top-0 w-[380px] rounded-b-2xl bg-green px-6 pb-3 pt-2.5 text-center text-white shadow-[0_14px_40px_rgba(10,34,70,0.25)]"
        style={{ x: '-50%' }}
      >
        {project && (
          <Link to={`/projects/${project.slug}`} className="block text-[9px] uppercase tracking-[0.2em] text-white/80 hover:text-white">
            {project.name}
          </Link>
        )}
        <p className="font-display text-[26px] font-normal uppercase leading-tight">{actions.title}</p>
        <dl className="mt-1.5 grid grid-cols-[auto_1fr_auto] items-end gap-4 text-left">
          <CardFact label="площадь" value={<>{formatNumber(item.area)} м²</>} />
          <CardFact label="стоимость" value={fullPrice(item.price)} center />
          <CardFact label={item.kind === 'living' ? 'спален' : 'уровней'} value={item.kind === 'living' ? (item.bedrooms >= 5 ? '5+' : item.bedrooms) : item.levels} />
        </dl>
        <p className="mt-0.5 text-[10px] text-white/80">при беспроцентной рассрочке</p>
      </motion.div>
    </header>
  )
}

function CardFact({ label, value, center }: { label: string; value: React.ReactNode; center?: boolean }) {
  return (
    <div className={center ? 'text-center' : undefined}>
      <dt className="text-[8px] uppercase tracking-[0.16em] text-white/70">{label}</dt>
      <dd className="whitespace-nowrap text-[15px] leading-tight">{value}</dd>
    </div>
  )
}

/* ---------- Боковое меню ---------- */

function Sidebar(props: {
  sections: { id: string; label: string }[]
  active: string
  onSelect: (id: string) => void
  item: Property
  views: string[]
  view: number
  onView: (i: number) => void
  plan: PlanState
  onPlan: (fn: (p: PlanState) => PlanState) => void
  actions: LotActions
}) {
  const { sections, active, onSelect, item, plan, onPlan } = props

  const extra: Record<string, React.ReactNode> = {
    views: (
      <div className="flex flex-col gap-px">
        {props.views.map((v, i) => (
          <ToggleChip key={v} active={props.view === i} onClick={() => props.onView(i)}>
            {v}
          </ToggleChip>
        ))}
      </div>
    ),
    plans: (
      <div className="space-y-3">
        <p className="text-[11px] leading-relaxed text-white/60">
          {item.kind === 'living'
            ? 'Если вас интересует большая площадь, можем предложить варианты объединения квартир.'
            : 'Можем объединить соседние помещения или выделить отдельный вход под ваш формат.'}
        </p>
        <button type="button" onClick={props.actions.request} className="w-full bg-green py-2.5 text-[12px] text-white transition-colors hover:bg-green-light">
          Оставить заявку
        </button>
        <div className="flex">
          <ToggleChip active={plan.furniture} onClick={() => onPlan((p) => ({ ...p, furniture: !p.furniture }))}>
            С мебелью
          </ToggleChip>
          <ToggleChip active={plan.dims} onClick={() => onPlan((p) => ({ ...p, dims: !p.dims }))}>
            С размерами
          </ToggleChip>
        </div>
        {item.levels > 1 && (
          <div className="flex flex-wrap">
            <ToggleChip active={plan.level === undefined} onClick={() => onPlan((p) => ({ ...p, level: undefined }))}>
              Все уровни
            </ToggleChip>
            {Array.from({ length: item.levels }, (_, i) => (
              <ToggleChip key={i} active={plan.level === i} onClick={() => onPlan((p) => ({ ...p, level: i }))}>
                Уровень {i + 1}
              </ToggleChip>
            ))}
          </div>
        )}
        <p className="text-[10px] leading-relaxed text-white/45">
          Представленные планировочные решения носят иллюстративный характер. Мебель, оборудование и отделка не входят в стоимость. Точные размеры — в договоре.
        </p>
      </div>
    ),
    about: (
      <p className="text-[10px] leading-relaxed text-white/45">
        Сайт носит исключительно информационный характер и не является публичной офертой. Цены и наличие уточняйте в отделе продаж.
      </p>
    ),
  }

  return (
    <aside
      data-lenis-prevent
      className="fixed bottom-0 left-0 z-30 w-[260px] overflow-y-auto bg-navy-deep px-5 pb-8 pt-10 text-white [scrollbar-width:none]"
      style={{ top: BAR }}
    >
      <nav aria-label="Разделы объекта">
        <ul>
          {sections.map((s) => {
            const on = s.id === active
            return (
              <li key={s.id} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => onSelect(s.id)}
                  aria-current={on ? 'true' : undefined}
                  className={cn(
                    'w-full py-3.5 text-left text-[12px] uppercase tracking-[0.08em] transition-colors duration-300',
                    on ? 'text-green-light' : 'text-white/80 hover:text-white',
                  )}
                >
                  {s.label}
                </button>
                <AnimatePresence initial={false}>
                  {on && extra[s.id] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4">{extra[s.id]}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

/* ---------- Описание ---------- */

function lotFacts(item: Property, project?: Project) {
  const living = item.kind === 'living'
  return [
    [
      { value: item.floor, label: 'этаж' },
      { value: item.building ?? 1, label: item.building ? 'корпус' : 'подъезд' },
      { value: item.number, label: 'номер' },
    ],
    [
      living ? { value: item.bedrooms, label: plural(item.bedrooms, ['спальня', 'спальни', 'спален']) } : { value: item.type, label: 'назначение' },
      { value: <>{formatNumber(item.area)}<small className="text-[0.5em]"> м²</small></>, label: 'площадь' },
      { value: <>{formatNumber(item.ceiling)}<small className="text-[0.5em]"> м</small></>, label: 'потолки' },
    ],
    [
      { value: item.levels, label: 'количество уровней' },
      { value: project?.finished ? 'Дом сдан' : (project?.completion ?? '—'), label: 'готовность' },
    ],
    [
      { value: <>{new Intl.NumberFormat('ru-RU').format(item.ppm)}<small className="text-[0.5em]"> сом</small></>, label: 'цена за м²' },
      { value: <>{new Intl.NumberFormat('ru-RU').format(item.price)}<small className="text-[0.5em]"> сом</small></>, label: 'стоимость' },
    ],
  ]
}

function AboutBlock({ item, project, actions }: { item: Property; project?: Project; actions: LotActions }) {
  const facts = lotFacts(item, project)
  return (
    <div className="grid gap-12 xl:grid-cols-[1.05fr_1fr] xl:gap-16">
      <Rise>
        {facts.map((row, i) => (
          <div key={i} className="grid grid-cols-3 gap-6 border-b border-white/15 py-5 first:pt-0">
            {row.map((f) => (
              <Fact key={f.label} value={f.value} label={f.label} className={row.length === 2 && f.label === 'стоимость' ? 'col-span-2' : undefined} />
            ))}
          </div>
        ))}
        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={actions.book}
            disabled={item.reserved}
            className="flex-1 rounded-lg bg-green px-5 py-3.5 text-[13px] text-white transition-colors hover:bg-green-light disabled:cursor-not-allowed disabled:opacity-50"
          >
            {item.reserved ? 'Уже забронировано' : 'Забронировать'}
          </button>
          <button
            type="button"
            onClick={actions.visit}
            className="flex-1 rounded-lg border border-white/40 px-5 py-3.5 text-[13px] transition-colors hover:border-white hover:bg-white hover:text-navy"
          >
            Записаться на просмотр
          </button>
        </div>
      </Rise>

      <Rise delay={0.12}>
        <div className="space-y-4 text-[14px] leading-relaxed text-white/85">
          {lotDescription(item, project).map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <button
          type="button"
          onClick={actions.toggleFavorite}
          aria-pressed={actions.favorite}
          className={cn('mt-6 flex items-center gap-2 text-[12px] transition-colors', actions.favorite ? 'text-green-light' : 'text-white/80 hover:text-white')}
        >
          <Bookmark size={15} strokeWidth={1.4} fill={actions.favorite ? 'currentColor' : 'none'} />
          {actions.favorite ? 'В избранном' : 'В избранное'}
        </button>
        <div className="mt-8 grid grid-cols-2 gap-8">
          <BulletList title="Преимущества" items={lotAdvantages(item, project)} />
          <BulletList title="Системы комфорта" items={COMFORT_SYSTEMS} />
        </div>
      </Rise>
    </div>
  )
}

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.14em] text-green-light">{title}</p>
      <ul className="mt-3 space-y-1.5 text-[12px] text-white/80">
        {items.map((t) => (
          <li key={t} className="flex gap-2">
            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-white/60" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Похожие ---------- */

export function Similar({ item, project, similar, actions, compact }: { item: Property; project?: Project; similar: Property[]; actions: LotActions; compact?: boolean }) {
  const fav = useFavorites()
  const cmp = useCompare()
  return (
    <>
      <Rise>
        <h2 className={cn('font-normal', compact ? 'text-[24px]' : 'text-[34px]')}>Похожие</h2>
        <p className="mt-2 max-w-[640px] text-[14px] text-muted">
          Продолжить подбор:{' '}
          <Link to={actions.links.params} className="text-blue hover:text-green">
            {item.type.toLowerCase()} в «{project?.name}»
          </Link>{' '}
          или{' '}
          <Link to={actions.links.sameType} className="text-blue hover:text-green">
            в других проектах Baitech
          </Link>
          .
        </p>
      </Rise>
      <div
        className={cn(
          'mt-6',
          compact ? '-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]' : 'grid gap-5 xl:grid-cols-3 lg:grid-cols-2',
        )}
      >
        {similar.map((p, i) => (
          <Rise key={p.id} delay={compact ? 0 : i * 0.08} className={cn('flex', compact && 'w-[86%] shrink-0 snap-start')}>
            <PropertyCard
              item={p}
              view="grid"
              currency="KGS"
              favorite={fav.has(p.id)}
              onFavorite={fav.toggle}
              compared={cmp.has(p.id)}
              onCompare={cmp.toggle}
            />
          </Rise>
        ))}
      </div>
      <div className={cn('mt-8 flex gap-3', compact && 'flex-col')}>
        <button type="button" onClick={actions.request} className="rounded-lg bg-green px-8 py-3.5 text-[13px] text-white transition-colors hover:bg-green-light">
          Оставить заявку
        </button>
        <Link to={CATALOG_PATH} className="rounded-lg border border-navy px-8 py-3.5 text-center text-[13px] transition-colors hover:bg-navy hover:text-white">
          Перейти в подбор
        </Link>
      </div>
    </>
  )
}

