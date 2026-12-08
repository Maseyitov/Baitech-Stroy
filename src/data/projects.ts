import tower from '@/assets/images/tower.jpg'
import mansion from '@/assets/images/green.jpg'
import city from '@/assets/images/dusk.jpg'
import mountain from '@/features/images/img1.jpg'
import estate from '@/features/images/img5.jpg'
import cliff from '@/features/images/img3.jpg'

/**
 * ПРОЕКТЫ BAITECH — выдуманные, для демонстрации.
 * Здесь один источник правды: страницы проектов, подбор, подписи к фото берут данные отсюда.
 */

export type ProjectStatus = 'building' | 'ready' | 'presale'

export type Project = {
  slug: string
  name: string
  /** Класс жилья */
  segment: string
  /** Формат: ЖК, клубный дом, виллы... */
  format: string
  district: string
  address: string
  status: ProjectStatus
  /** Срок сдачи / год сдачи */
  completion: string
  /** Дом сдан — для фильтра «Дом сдан» в подборе */
  finished: boolean
  /** Цвет-метка проекта (миниатюры, бейджи) */
  color: string
  /** Главное фото (временное — заменить на рендеры) */
  image: string
  tagline: string
  coords: [number, number]
}

export const PROJECTS: Project[] = [
  {
    slug: 'ala-too-residence',
    name: 'Ала-Тоо Резиденс',
    segment: 'Премиум',
    format: 'Жилой комплекс',
    district: 'Октябрьский район',
    address: 'Бишкек, ул. Ахунбаева',
    status: 'building',
    completion: 'IV кв. 2027',
    finished: false,
    color: '#0e2e5b',
    image: mountain,
    tagline: 'Дом с панорамой на хребет Ала-Тоо и собственным садом на крыше',
    coords: [42.8432, 74.6151],
  },
  {
    slug: 'archa-house',
    name: 'Арча Хаус',
    segment: 'Бизнес',
    format: 'Клубный дом',
    district: 'Первомайский район',
    address: 'Бишкек, ул. Токтогула',
    status: 'ready',
    completion: '2025',
    finished: true,
    color: '#00a651',
    image: mansion,
    tagline: 'Камерный дом на 48 квартир в двух шагах от Дубового парка',
    coords: [42.8766, 74.6067],
  },
  {
    slug: 'ordo-tower',
    name: 'Ордо Тауэр',
    segment: 'Премиум',
    format: 'Высотный дом',
    district: 'Ленинский район',
    address: 'Бишкек, пр. Манаса',
    status: 'building',
    completion: 'II кв. 2028',
    finished: false,
    color: '#1e4ed8',
    image: tower,
    tagline: '32 этажа, пентхаусы с террасами и лобби с двойной высотой',
    coords: [42.8612, 74.5878],
  },
  {
    slug: 'chui-park',
    name: 'Чуй Парк',
    segment: 'Комфорт+',
    format: 'Квартал',
    district: 'Свердловский район',
    address: 'Бишкек, пр. Чуй',
    status: 'ready',
    completion: '1 очередь сдана',
    finished: true,
    color: '#1b4380',
    image: estate,
    tagline: 'Квартал из четырёх корпусов вокруг парка без машин',
    coords: [42.8785, 74.6432],
  },
  {
    slug: 'cholpon-ata-village',
    name: 'Чолпон-Ата Вилладж',
    segment: 'Загородный',
    format: 'Виллы и таунхаусы',
    district: 'Иссык-Кульская область',
    address: 'Чолпон-Ата, первая линия',
    status: 'presale',
    completion: '2028',
    finished: false,
    color: '#02c064',
    image: cliff,
    tagline: 'Виллы у озера с видом на горы и собственным пляжем',
    coords: [42.6493, 77.0823],
  },
  {
    slug: 'baitech-plaza',
    name: 'BAITECH Плаза',
    segment: 'Коммерция',
    format: 'Бизнес-центр',
    district: 'Ленинский район',
    address: 'Бишкек, ул. Киевская',
    status: 'ready',
    completion: '2024',
    finished: true,
    color: '#66707d',
    image: city,
    tagline: 'Офисы класса А и торговые помещения на первой линии',
    coords: [42.8743, 74.5912],
  },
]

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  building: 'Строится',
  ready: 'Сдан',
  presale: 'Старт продаж',
}

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)
