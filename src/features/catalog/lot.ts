import type { Project } from '@/data/projects'
import { PHOTOS } from '@/assets/photos'
import type { Property } from './types'
import { bedroomsLabel, formatNumber, plural } from './format'

/**
 * Всё, что нужно странице объекта: адрес-слаг, заголовок и тексты описания.
 * Пока нет CMS, тексты собираются из характеристик объекта — у каждого лота свои.
 */

const TRANSLIT: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sch',
  ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
}

export const translit = (s: string) =>
  [...s.toLowerCase()]
    .map((c) => TRANSLIT[c] ?? c)
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** /podbor/ala-too-residence-penthaus-25a-obj-12 — как у Sminex: проект, тип, номер и код лота */
export const propertyPath = (p: Property) => `/podbor/${p.projectId}-${translit(p.type)}-${translit(p.number)}-${p.id}`

/** Код лота из адреса; старые ссылки вида /podbor/obj-12 тоже работают */
export const idFromSlug = (slug: string) => /(obj-\d+)$/.exec(slug)?.[1] ?? slug

export const lotTitle = (p: Property) => `${p.type} ${p.number}`

/* ---------- Заголовок над видео ---------- */

const BASE: Record<string, string> = {
  Пентхаус: 'Роскошный пентхаус',
  'Двухуровневая квартира': 'Двухуровневая квартира',
  Ситихаус: 'Ситихаус',
  Вилла: 'Вилла',
  Особняк: 'Особняк',
  Офис: 'Офис',
  'Торговое помещение': 'Торговое помещение',
  Ресторан: 'Помещение под ресторан',
}

const WITH: Record<string, string> = {
  Терраса: 'собственной террасой',
  Камин: 'дровяным камином',
  Бассейн: 'личным бассейном',
  'Панорамные окна': 'панорамным остеклением',
  Кабинет: 'отдельным кабинетом',
  Гардеробная: 'гардеробной',
  'Отдельный вход': 'отдельным входом',
  'Витринные окна': 'витринными окнами',
  'Высокие потолки': 'высокими потолками',
}

const VIEW_WITH: Record<string, string> = {
  'На горы': 'видом на горы Ала-Тоо',
  'На город': 'видом на город',
  'На парк': 'видом на парк',
  'Во двор': 'окнами в тихий двор',
}

/** «Роскошный пентхаус с собственной террасой и видом на горы Ала-Тоо» */
export function lotHeadline(p: Property) {
  const base = BASE[p.type] ?? (p.bedrooms >= 3 ? 'Просторная квартира' : 'Светлая квартира')
  const parts = p.features.map((f) => WITH[f]).filter(Boolean).slice(0, 2)
  if (parts.length < 2 && VIEW_WITH[p.views[0]]) parts.push(VIEW_WITH[p.views[0]])
  if (!parts.length) return base
  return `${base} с ${parts.slice(0, -1).join(', ')}${parts.length > 1 ? ' и ' : ''}${parts[parts.length - 1]}`
}

/* ---------- Описание ---------- */

const SIDE_TO: Record<string, string> = { Север: 'север', Юг: 'юг', Восток: 'восток', Запад: 'запад' }
const VIEW_TEXT: Record<string, string> = {
  'На горы': 'на заснеженные вершины Ала-Тоо',
  'На город': 'на панораму города',
  'На парк': 'на зелёный массив парка',
  'Во двор': 'на закрытый двор без машин',
}

const joinRu = (list: string[]) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} и ${list[list.length - 1]}` : list[0] ?? '')

export function lotDescription(p: Property, project?: Project): string[] {
  const living = p.kind === 'living'
  const top = p.floor === p.floorsTotal && p.floorsTotal > 3
  const intro = living
    ? top
      ? `${lotHeadline(p)}. Один лот на верхнем этаже — без соседей сверху и с максимальной приватностью.`
      : `${lotHeadline(p)} в ${project ? `«${project.name}»` : 'проекте Baitech'}: ${formatNumber(p.area)} м² продуманного пространства для жизни.`
    : `${lotHeadline(p)} площадью ${formatNumber(p.area)} м² в ${project ? `«${project.name}»` : 'проекте Baitech'} — готовая площадка для бизнеса с собственной аудиторией жителей.`

  const plan = living
    ? p.bedrooms >= 3
      ? `Пространство решено как самостоятельная архитектурная композиция: ${bedroomsLabel(p.bedrooms)}, гостиная с кухней-столовой и приватное крыло спален с собственными ванными. Потолки ${formatNumber(p.ceiling)} м и большие окна делают комнаты по-настоящему воздушными.`
      : `Функциональная планировка без потерянных метров: ${bedroomsLabel(p.bedrooms)}, кухня-гостиная и вместительные системы хранения. Потолки ${formatNumber(p.ceiling)} м — заметно выше привычного.`
    : `Свободная планировка позволяет организовать пространство под задачи бизнеса: открытые зоны, переговорные, ресепшн. Потолки ${formatNumber(p.ceiling)} м и мощность до 0,25 кВт на м² заложены с запасом.`

  const levels =
    p.levels > 1
      ? ` Объект занимает ${p.levels} ${plural(p.levels, ['уровень', 'уровня', 'уровней'])}, соединённых внутренней лестницей.`
      : ''

  const sides = p.sides.map((s) => SIDE_TO[s]).filter(Boolean)
  const views = p.views.map((v) => VIEW_TEXT[v]).filter(Boolean)
  const light = `Окна выходят на ${joinRu(sides)}${views.length ? `, вид — ${joinRu(views)}` : ''}. Естественного света хватает в течение всего дня.${levels}`

  const finish = p.finishing
    ? 'Объект передаётся с чистовой отделкой по проекту архитекторов Baitech: натуральный камень, инженерная доска, сантехника европейских брендов. Заезжать можно сразу после сделки.'
    : 'Объект передаётся без отделки, с подготовленной разводкой инженерных систем — это свобода реализовать собственный дизайн-проект. Поможем подобрать архитектора и бригаду.'

  const tagline = project?.tagline && (/[.!?]$/.test(project.tagline) ? project.tagline : `${project.tagline}.`)
  return [intro, plan, light, finish, tagline].filter(Boolean) as string[]
}

export function lotAdvantages(p: Property, project?: Project) {
  const list = [...p.features]
  if (p.views.some((v) => v === 'На горы' || v === 'На город')) list.push('Видовая квартира')
  if (p.sides.length > 1) list.push(`Окна на ${p.sides.length} стороны света`)
  if (p.ceiling >= 3.5) list.push('Высокие потолки')
  if (p.finishing) list.push('Чистовая отделка')
  if (project?.finished) list.push('Дом сдан')
  return [...new Set(list)]
}

export const COMFORT_SYSTEMS = [
  'Приточно-вытяжная вентиляция с тонкой фильтрацией воздуха',
  'Индивидуальная VRF-система кондиционирования',
  'Увлажнение воздуха в каждой комнате',
  'Очистка воды до уровня питьевой',
  'Круглогодичная подача горячей воды без плановых отключений',
  'Тёплые полы в ванных и холлах',
  'Скоростные бесшумные лифты',
  'Сейсмоизоляция и мониторинг каркаса 24/7',
  'Доступ в дом по Face ID',
]

/* ---------- Виды из окон ---------- */

const VIEW_PHOTO: Record<string, string> = {
  'На горы': PHOTOS.bishkek_mountains,
  'На город': PHOTOS.bishkek_aerial,
  'На парк': PHOTOS.yard_1,
  'Во двор': PHOTOS.yard_2,
}

const VIEW_LABEL: Record<string, string> = { 'На горы': 'Вид на горы', 'На город': 'Вид на город', 'На парк': 'Вид на парк', 'Во двор': 'Вид во двор' }

export type LotView = { label: string; src: string }

export function lotViews(p: Property, project?: Project): LotView[] {
  const street = project?.address.split(',').pop()?.trim()
  const list: LotView[] = p.views.map((v, i) => ({
    label: i === 0 && street ? `${VIEW_LABEL[v] ?? v} · ${street}` : (VIEW_LABEL[v] ?? v),
    src: VIEW_PHOTO[v] ?? PHOTOS.bishkek_mountains,
  }))
  if (p.features.includes('Терраса')) list.push({ label: `Терраса с видом ${p.views[0]?.toLowerCase() ?? 'на горы'}`, src: PHOTOS.rooftop_1 })
  return list
}

/** Фото приквартирного холла и лобби — общие для дома */
export const HALL_PHOTOS = [
  { src: PHOTOS.hall, caption: 'Лифтовой холл' },
  { src: PHOTOS.lounge, caption: 'Приквартирный холл' },
]
export const LOBBY_PHOTOS = [
  { src: PHOTOS.lobby, caption: 'Лобби с ресепшн' },
  { src: PHOTOS.lounge_fire, caption: 'Лаунж с камином' },
]

export const fullPrice = (som: number) => `${new Intl.NumberFormat('ru-RU').format(som)} сом`
