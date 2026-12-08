import type { Kind, Project, SortKey } from './types'
import { PROJECTS as ALL_PROJECTS } from '@/data/projects'

/** Курс для отображения цен в долларах */
export const USD_RATE = 87.5

/** Проекты для фильтра берём из общего списка src/data/projects.ts */
export const PROJECTS: Project[] = ALL_PROJECTS.map((p) => ({
  id: p.slug,
  name: p.name,
  color: p.color,
  finished: p.finished,
}))

export const PROJECT_BY_ID = Object.fromEntries(PROJECTS.map((p) => [p.id, p]))

export type TypeOption = { value: string; hint?: string }

export const TYPES: Record<Kind, TypeOption[]> = {
  living: [
    { value: 'Квартира' },
    { value: 'Пентхаус', hint: 'Квартира на последнем этаже с увеличенной высотой потолков и террасой' },
    { value: 'Двухуровневая квартира', hint: 'Квартира на двух этажах с внутренней лестницей' },
    { value: 'Ситихаус', hint: 'Таунхаус в городской черте с отдельным входом' },
    { value: 'Вилла', hint: 'Отдельный дом на территории комплекса' },
    { value: 'Особняк', hint: 'Отдельный многоуровневый дом с собственным участком' },
  ],
  commercial: [
    { value: 'Офис' },
    { value: 'Торговое помещение' },
    { value: 'Ресторан', hint: 'Помещение с вытяжкой и отдельным входом' },
  ],
}

export const FEATURES: Record<Kind, string[]> = {
  living: [
    'Терраса',
    'Бассейн',
    'Камин',
    'Балкон',
    'Панорамные окна',
    'Окно в ванной',
    'Гардеробная',
    'Кабинет',
    'Комната для гостей',
    'Кладовая',
    'Машиноместо',
  ],
  commercial: ['Отдельный вход', 'Витринные окна', 'Высокие потолки', 'Терраса', 'Машиноместо'],
}

export const VIEWS = ['На горы', 'На город', 'На парк', 'Во двор']

export const SIDES = ['Север', 'Юг', 'Восток', 'Запад']

export const BEDROOM_OPTIONS = [1, 2, 3, 4, 5]

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'price-desc', label: 'Сначала дороже' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'area-desc', label: 'Площадь: по убыванию' },
  { value: 'area-asc', label: 'Площадь: по возрастанию' },
  { value: 'ppm-asc', label: 'Цена за м²: по возрастанию' },
]

export const PAGE_SIZE = 12
