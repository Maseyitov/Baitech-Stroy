import { Link } from 'react-router-dom'
import { propertyPath } from '@/features/catalog/lot'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { PROPERTIES } from '@/features/catalog/data'
import { PROJECT_BY_ID } from '@/features/catalog/options'
import type { Property } from '@/features/catalog/types'
import { bedroomsLabel, formatNumber, formatPpm, formatPrice } from '@/features/catalog/format'
import { useCompare } from '@/features/catalog/useFavorites'
import { PlanSchematic } from '@/features/catalog/components/FloorPlan'
import CatalogShell, { EmptyState } from '@/features/catalog/components/CatalogShell'

type Row = { label: string; get: (p: Property) => string; /** Лучшее значение подсвечивается */ best?: 'min' | 'max'; num?: (p: Property) => number }

const ROWS: Row[] = [
  { label: 'Проект', get: (p) => PROJECT_BY_ID[p.projectId]?.name ?? '' },
  { label: 'Тип', get: (p) => p.type },
  { label: 'Цена', get: (p) => formatPrice(p.price, 'KGS'), best: 'min', num: (p) => p.price },
  { label: 'Цена за м²', get: (p) => formatPpm(p.ppm, 'KGS'), best: 'min', num: (p) => p.ppm },
  { label: 'Площадь', get: (p) => `${formatNumber(p.area)} м²`, best: 'max', num: (p) => p.area },
  { label: 'Спальни', get: (p) => (p.bedrooms ? bedroomsLabel(p.bedrooms) : '—') },
  { label: 'Этаж', get: (p) => `${p.floor} из ${p.floorsTotal}` },
  { label: 'Потолки', get: (p) => `${formatNumber(p.ceiling)} м`, best: 'max', num: (p) => p.ceiling },
  { label: 'Отделка', get: (p) => (p.finishing ? 'Да' : 'Нет') },
  { label: 'Вид', get: (p) => p.views.join(', ') || '—' },
  { label: 'Преимущества', get: (p) => p.features.join(', ') || '—' },
]

/** Сравнение до 4 объектов в таблице; лучшие значения выделены зелёным */
export default function Compare() {
  const cmp = useCompare()
  const items = cmp.ids.map((id) => PROPERTIES.find((p) => p.id === id)).filter(Boolean) as Property[]

  return (
    <CatalogShell title="Сравнение" sub={items.length ? `${items.length} из ${cmp.max}` : undefined}>
      {items.length === 0 ? (
        <EmptyState text="Добавьте до четырёх объектов кнопкой сравнения на карточке" />
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl bg-white [scrollbar-width:thin]">
          <table className="w-full min-w-[640px] border-collapse text-[13px]">
            <thead>
              <tr>
                <th className="w-[160px]" />
                {items.map((p) => (
                  <th key={p.id} className="relative p-4 text-left align-top font-normal">
                    <button
                      type="button"
                      aria-label="Убрать из сравнения"
                      onClick={() => cmp.toggle(p.id)}
                      className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-surface hover:bg-navy hover:text-white"
                    >
                      <X size={14} />
                    </button>
                    <div className="h-[150px] pr-8">
                      <PlanSchematic seed={p.seed} levels={1} terrace={p.features.includes('Терраса')} />
                    </div>
                    <Link to={propertyPath(p)} className="mt-3 block font-display text-[16px] text-blue hover:text-green">
                      №{p.number}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => {
                const nums = row.num ? items.map(row.num) : []
                const target = row.best === 'min' ? Math.min(...nums) : Math.max(...nums)
                return (
                  <tr key={row.label} className="border-t border-line/60">
                    <th scope="row" className="p-4 text-left align-top text-[12px] font-normal text-muted">
                      {row.label}
                    </th>
                    {items.map((p) => (
                      <td
                        key={p.id}
                        className={cn('p-4 align-top', row.num && items.length > 1 && row.num(p) === target && 'font-medium text-green')}
                      >
                        {row.get(p)}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </CatalogShell>
  )
}
