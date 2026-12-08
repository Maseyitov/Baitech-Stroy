import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'
import type { Project } from '@/data/projects'
import type { Property } from '@/features/catalog/types'

/** Одинаковое появление для всех блоков страницы — чтобы анимации не выглядели «каждая сама по себе» */
export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export type Slide = { src: string; caption: string }

/**
 * Фото на всю ширину с круглыми стрелками, как в галерее Sminex.
 * Смена — мягкое растворение с лёгким приближением; на телефоне листается пальцем.
 */
export function PhotoSlider({
  slides,
  title,
  className,
  compact,
}: {
  slides: Slide[]
  /** Заголовок поверх фото (например «Приквартирный холл») */
  title?: string
  className?: string
  compact?: boolean
}) {
  const [i, setI] = useState(0)
  const go = (d: number) => setI((v) => (v + d + slides.length) % slides.length)
  const slide = slides[i]
  if (!slide) return null

  return (
    <div className={cn('relative overflow-hidden bg-navy-deep', className)}>
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.src}
          src={slide.src}
          alt={slide.caption}
          loading="lazy"
          draggable={false}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: EASE_OUT }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Свайп на тач-экранах */}
      <motion.div
        className="absolute inset-0 touch-pan-y"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => {
          if (info.offset.x < -40) go(1)
          else if (info.offset.x > 40) go(-1)
        }}
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />

      <div className={cn('pointer-events-none absolute text-white', compact ? 'bottom-4 left-4' : 'bottom-8 left-8')}>
        {title && <p className={cn('font-display font-light uppercase', compact ? 'text-[20px]' : 'text-[30px]')}>{title}</p>}
        <AnimatePresence mode="wait">
          <motion.p
            key={slide.caption}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="text-[13px] text-white/85"
          >
            {slide.caption}
          </motion.p>
        </AnimatePresence>
      </div>

      {slides.length > 1 && (
        <>
          <ArrowButton side="left" compact={compact} onClick={() => go(-1)} />
          <ArrowButton side="right" compact={compact} onClick={() => go(1)} />
          <div className={cn('absolute flex gap-1.5', compact ? 'bottom-5 right-4' : 'bottom-9 right-8')}>
            {slides.map((s, n) => (
              <button
                key={s.src + n}
                type="button"
                aria-label={`Фото ${n + 1}`}
                onClick={() => setI(n)}
                className={cn('h-[3px] rounded-full transition-all duration-500', n === i ? 'w-8 bg-white' : 'w-4 bg-white/45')}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function ArrowButton({ side, onClick, compact }: { side: 'left' | 'right'; onClick: () => void; compact?: boolean }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      aria-label={side === 'left' ? 'Предыдущее фото' : 'Следующее фото'}
      onClick={onClick}
      className={cn(
        'absolute top-1/2 grid -translate-y-1/2 place-items-center rounded-full bg-green text-white shadow-lg transition-[background,transform] duration-300 hover:scale-105 hover:bg-green-light',
        compact ? 'h-9 w-9' : 'h-12 w-12',
        side === 'left' ? (compact ? 'left-3' : 'left-6') : compact ? 'right-3' : 'right-6',
      )}
    >
      <Icon size={compact ? 18 : 22} strokeWidth={1.5} />
    </button>
  )
}

/* ---------- Генплан ---------- */

function rng(seed: number) {
  let s = seed % 2147483647
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const LOTS = [
  { x: 150, y: 70, w: 310, h: 165 },
  { x: 540, y: 70, w: 360, h: 140 },
  { x: 150, y: 310, w: 230, h: 175 },
  { x: 630, y: 285, w: 270, h: 200 },
]
const LETTERS = ['А', 'Б', 'В', 'Г']

/** Схема участка: улицы, корпуса, двор; корпус объекта подсвечен, на нём проступает схема этажа */
export function MasterPlan({ item, project }: { item: Property; project?: Project }) {
  const rand = rng(item.seed + 101)
  const target = item.building && LETTERS.includes(item.building) ? LETTERS.indexOf(item.building) : item.seed % LOTS.length
  const street = project?.address.split(',').pop()?.trim() ?? 'ул. Ахунбаева'
  const trees = Array.from({ length: 46 }, () => ({ x: 110 + rand() * 820, y: 50 + rand() * 450, r: 7 + rand() * 9 }))
    .filter((t) => !LOTS.some((l) => t.x > l.x - 12 && t.x < l.x + l.w + 12 && t.y > l.y - 12 && t.y < l.y + l.h + 12))
  const t = LOTS[target]

  return (
    <svg viewBox="0 0 1000 620" className="h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Расположение корпуса на генплане">
      <rect width="1000" height="620" fill="#d9dee5" />
      {/* Улицы */}
      <rect x="0" y="545" width="1000" height="75" fill="#c3cad3" />
      <line x1="0" y1="582" x2="1000" y2="582" stroke="#fff" strokeWidth="2" strokeDasharray="18 14" />
      <rect x="0" y="0" width="70" height="545" fill="#c3cad3" />
      <line x1="35" y1="0" x2="35" y2="545" stroke="#fff" strokeWidth="2" strokeDasharray="18 14" />
      <text x="520" y="608" textAnchor="middle" fontSize="15" fill="#5b6675" fontFamily="var(--font-sans)">
        {street}
      </text>
      <text x="56" y="280" textAnchor="middle" fontSize="14" fill="#5b6675" fontFamily="var(--font-sans)" transform="rotate(-90 56 280)">
        пер. Садовый
      </text>

      {/* Участок и двор */}
      <rect x="100" y="40" width="840" height="480" rx="14" fill="#eef1f4" stroke="#c8ced6" />
      <path d="M 470 260 C 520 230, 580 300, 620 270" stroke="#d6dbe1" strokeWidth="14" fill="none" strokeLinecap="round" />
      <circle cx="520" cy="270" r="34" fill="#e6ebe2" stroke="#c8d3c3" />
      <text x="520" y="274" textAnchor="middle" fontSize="11" fill="#6c7a66" fontFamily="var(--font-sans)">
        двор без машин
      </text>
      {trees.map((tr, n) => (
        <circle key={n} cx={tr.x} cy={tr.y} r={tr.r} fill="var(--color-green)" opacity={0.18 + (n % 4) * 0.06} />
      ))}

      {/* Корпуса */}
      {LOTS.map((l, n) =>
        n === target ? null : (
          <g key={n}>
            <rect x={l.x + 6} y={l.y + 8} width={l.w} height={l.h} fill="#b9c0ca" opacity="0.5" />
            <rect x={l.x} y={l.y} width={l.w} height={l.h} fill="#fbfcfd" stroke="#9aa6b4" />
            <text x={l.x + l.w / 2} y={l.y + l.h / 2 + 5} textAnchor="middle" fontSize="14" fill="#8a95a3" fontFamily="var(--font-sans)">
              Корпус {LETTERS[n]}
            </text>
          </g>
        ),
      )}

      <g>
        <rect x={t.x + 6} y={t.y + 8} width={t.w} height={t.h} fill="#0a2246" opacity="0.25" />
        <motion.rect
          x={t.x}
          y={t.y}
          width={t.w}
          height={t.h}
          fill="var(--color-green)"
          initial={{ opacity: 0.15 }}
          whileInView={{ opacity: 0.92 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.2 }}
        />
        {/* Схема этажа проступает на корпусе */}
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: 0.9 }}
          stroke="#fff"
          strokeWidth="1.2"
          fill="none"
        >
          <rect x={t.x + 14} y={t.y + 14} width={t.w - 28} height={t.h - 28} />
          {Array.from({ length: 4 }, (_, n) => (
            <line key={n} x1={t.x + 14 + ((t.w - 28) / 5) * (n + 1)} y1={t.y + 14} x2={t.x + 14 + ((t.w - 28) / 5) * (n + 1)} y2={t.y + t.h * 0.45} />
          ))}
          <line x1={t.x + 14} y1={t.y + t.h * 0.45} x2={t.x + t.w - 14} y2={t.y + t.h * 0.45} />
          <line x1={t.x + t.w * 0.55} y1={t.y + t.h * 0.45} x2={t.x + t.w * 0.55} y2={t.y + t.h - 14} />
        </motion.g>
        <text x={t.x + t.w / 2} y={t.y + t.h / 2 + 30} textAnchor="middle" fontSize="15" fill="#fff" fontFamily="var(--font-sans)">
          Корпус {item.building && LETTERS.includes(item.building) ? item.building : LETTERS[target]} · {item.floor} этаж
        </text>
      </g>

      {/* Север */}
      <g transform="translate(905 95)">
        <circle r="22" fill="#fff" stroke="#c8ced6" />
        <path d="M0 -14 L6 6 L0 2 L-6 6 Z" fill="var(--color-navy)" />
        <text y="38" textAnchor="middle" fontSize="12" fill="#5b6675" fontFamily="var(--font-sans)">
          С
        </text>
      </g>
    </svg>
  )
}

/** Значение + подпись в сетке характеристик */
export function Fact({ value, label, className }: { value: ReactNode; label: string; className?: string }) {
  return (
    <div className={cn('min-w-0', className)}>
      <p className="font-display text-[30px] font-light leading-tight">{value}</p>
      <p className="mt-1 text-[11px] opacity-70">{label}</p>
    </div>
  )
}

/** Кнопка-переключатель в боковом меню (С мебелью / С размерами, этажи, виды) */
export function ToggleChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'min-h-[34px] flex-1 border px-2 py-1.5 text-[11px] leading-tight transition-colors duration-300',
        active ? 'border-green bg-green text-white' : 'border-white/25 text-white/80 hover:border-white/60 hover:text-white',
      )}
    >
      {children}
    </button>
  )
}
