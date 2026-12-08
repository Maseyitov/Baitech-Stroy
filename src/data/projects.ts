import tower from '@/assets/images/tower.jpg'
import mansion from '@/assets/images/green.jpg'
import city from '@/assets/images/dusk.jpg'
import mountain from '@/features/images/img1.jpg'
import estate from '@/features/images/img5.jpg'
import cliff from '@/features/images/img3.jpg'
import pool from '@/features/images/img2.jpg'
import palace from '@/assets/images/navy.jpg'
import { PHOTOS as P } from '@/assets/photos'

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
  floors: string
  flats: number
  ceiling: string
  /** Абзацы «О проекте» */
  about: string[]
  /** Главные особенности: фото + текст */
  highlights: { title: string; text: string; image: string }[]
  gallery: { src: string; caption: string }[]
  /** Что рядом: минуты пешком / на машине */
  nearby: { name: string; minutes: number; by: 'walk' | 'car' }[]
  /** Ход строительства — только у строящихся */
  progress?: { month: string; text: string; photos: string[] }[]
}

const DOCS_PROGRESS = (start: string[]): Project['progress'] => [
  { month: start[0], text: 'Монолитные работы на 18 этаже, начат монтаж фасадных кассет.', photos: [P.construction_1, P.construction_2] },
  { month: start[1], text: 'Завершён каркас подземного паркинга, идёт кладка перегородок.', photos: [P.construction_3, P.construction_1] },
  { month: start[2], text: 'Котлован, устройство фундаментной плиты, вынос инженерных сетей.', photos: [P.construction_2, P.construction_3] },
]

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
    floors: '12–16',
    flats: 214,
    ceiling: '3,2 м',
    about: [
      'Ала-Тоо Резиденс стоит на тихой улице в верхней части города: отсюда хребет виден почти из каждой квартиры. Три корпуса разной высоты расставлены так, чтобы не закрывать вид друг другу.',
      'Во дворе — сад на месте бывшего яблоневого питомника: мы сохранили старые деревья и добавили площадки для детей и спорта. Машины уходят в двухуровневый паркинг.',
    ],
    highlights: [
      { title: 'Вид на горы', text: 'Панорамные окна от пола до потолка и террасы на верхних этажах. Хребет Ала-Тоо — главная «картина» в каждой гостиной.', image: P.bishkek_mountains },
      { title: 'Сад на крыше', text: 'На эксплуатируемой кровле — зелёная терраса для жителей: лаунж-зона, летняя кухня и площадка для йоги.', image: P.rooftop_1 },
      { title: 'Спорт без доплат', text: 'Фитнес-зал и зал функционального тренинга в лобби, открыты для жителей круглосуточно.', image: P.gym_2 },
    ],
    gallery: [
      { src: mountain, caption: 'Панорама комплекса' },
      { src: P.bishkek_mountains, caption: 'Вид на горы с верхних этажей' },
      { src: P.rooftop_2, caption: 'Терраса на крыше' },
      { src: P.living, caption: 'Интерьер квартиры с отделкой' },
    ],
    nearby: [
      { name: 'Ботанический сад', minutes: 7, by: 'walk' },
      { name: 'Школа-гимназия', minutes: 5, by: 'walk' },
      { name: 'ТРЦ «Asia Mall»', minutes: 10, by: 'car' },
      { name: 'Центр города', minutes: 15, by: 'car' },
    ],
    progress: DOCS_PROGRESS(['Ноябрь 2026', 'Сентябрь 2026', 'Июль 2026']),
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
    floors: '7',
    flats: 48,
    ceiling: '3,4 м',
    about: [
      'Арча Хаус — камерный клубный дом на 48 квартир. Всего шесть квартир на этаже, свой консьерж и закрытый двор с можжевеловым садом, давшим дому имя.',
      'Дом сдан в 2025 году и уже живёт полной жизнью: работает каминная гостиная, детский клуб и служба комфорта BAITECH.',
    ],
    highlights: [
      { title: 'Камерность', text: 'Шесть квартир на этаже и отдельный лифт в паркинг. Соседи знают друг друга, а дом — каждого жителя.', image: P.hall },
      { title: 'Каминная гостиная', text: 'Общая гостиная с камином и библиотекой — место для встреч, праздников и спокойной работы.', image: P.lounge_fire },
      { title: 'Двор-сад', text: 'Можжевельник, яблони и газоны — двор без машин, где тихо даже в центре города.', image: P.yard_3 },
    ],
    gallery: [
      { src: mansion, caption: 'Входная группа' },
      { src: P.lounge_fire, caption: 'Каминная гостиная' },
      { src: P.yard_2, caption: 'Двор-сад' },
      { src: P.bedroom_2, caption: 'Спальня в квартире с отделкой' },
    ],
    nearby: [
      { name: 'Дубовый парк', minutes: 3, by: 'walk' },
      { name: 'Филармония', minutes: 8, by: 'walk' },
      { name: 'Площадь Ала-Тоо', minutes: 12, by: 'walk' },
      { name: 'Аэропорт «Манас»', minutes: 30, by: 'car' },
    ],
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
    floors: '32',
    flats: 286,
    ceiling: '3,3–4,5 м',
    about: [
      'Ордо Тауэр — самый высокий жилой дом проекта BAITECH: 32 этажа над проспектом Манаса. Нижние этажи заняты лобби двойной высоты, кафе и коворкингом для жителей.',
      'На верхних этажах — пентхаусы с террасами и видом и на горы, и на город. Дом рассчитан на сейсмическую нагрузку 9 баллов.',
    ],
    highlights: [
      { title: 'Лобби двойной высоты', text: 'Входная группа с консьерж-службой, зоной ожидания и галереей. Как в лучших отелях — только для жителей.', image: P.lobby },
      { title: 'Пентхаусы', text: 'Квартиры на последних этажах с потолками до 4,5 м и собственными террасами.', image: P.facade_glass },
      { title: 'Паркинг XL', text: 'Трёхуровневый подземный паркинг с увеличенными машино-местами и зарядками для электромобилей.', image: P.parking_1 },
    ],
    gallery: [
      { src: tower, caption: 'Вечерний силуэт' },
      { src: P.facade_glass, caption: 'Фасад' },
      { src: palace, caption: 'Подсветка' },
      { src: P.lounge, caption: 'Гостиная в лобби' },
    ],
    nearby: [
      { name: 'Проспект Манаса', minutes: 1, by: 'walk' },
      { name: 'Национальная библиотека', minutes: 10, by: 'walk' },
      { name: 'ЦУМ', minutes: 7, by: 'car' },
      { name: 'Аэропорт «Манас»', minutes: 25, by: 'car' },
    ],
    progress: DOCS_PROGRESS(['Октябрь 2026', 'Август 2026', 'Май 2026']),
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
    floors: '9–14',
    flats: 620,
    ceiling: '3,0 м',
    about: [
      'Чуй Парк — квартал из четырёх корпусов вокруг собственного парка площадью 1,2 гектара. Машины не заезжают во двор: паркинг под всем кварталом.',
      'В первых этажах — пекарня, аптека, детский сад и кофейни. Первая очередь сдана, вторая строится.',
    ],
    highlights: [
      { title: 'Парк внутри', text: 'Аллеи, газоны, площадки для детей и спорта — без машин и шума проспекта.', image: P.yard_1 },
      { title: 'Детям', text: 'Детский сад в квартале и площадки для трёх возрастов. Детей видно из окон квартир.', image: P.playground_2 },
      { title: 'Всё рядом', text: 'Магазины, кафе и сервисы на первых этажах — за покупками не нужно ехать.', image: P.kitchen },
    ],
    gallery: [
      { src: estate, caption: 'Квартал с высоты' },
      { src: P.yard_1, caption: 'Парк' },
      { src: P.playground_1, caption: 'Игровой городок' },
      { src: P.living, caption: 'Квартира с отделкой' },
    ],
    nearby: [
      { name: 'Парк Ататюрк', minutes: 10, by: 'walk' },
      { name: 'Школа', minutes: 4, by: 'walk' },
      { name: 'Ошский рынок', minutes: 12, by: 'car' },
      { name: 'Центр города', minutes: 15, by: 'car' },
    ],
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
    floors: '2–3',
    flats: 64,
    ceiling: '3,5 м',
    about: [
      'Чолпон-Ата Вилладж — посёлок вилл и таунхаусов на северном берегу Иссык-Куля. Каждая вилла стоит на своём участке, а у посёлка — собственный пляж и причал.',
      'Дома строятся из клееного бруса и камня, с террасами на озеро. Управление и охрана — на службе комфорта BAITECH круглый год.',
    ],
    highlights: [
      { title: 'Первая линия', text: 'Собственный пляж, причал и прогулочная набережная только для жителей посёлка.', image: P.issyk_kul_1 },
      { title: 'Бассейны', text: 'У каждой виллы — подогреваемый бассейн, у посёлка — спа-центр с видом на горы.', image: pool },
      { title: 'Горы рядом', text: 'Горные ущелья Кюнгей Ала-Тоо — в 20 минутах. Летом треккинг, зимой — лыжи.', image: P.issyk_kul_2 },
    ],
    gallery: [
      { src: cliff, caption: 'Виллы на склоне' },
      { src: P.issyk_kul_1, caption: 'Пляж посёлка' },
      { src: pool, caption: 'Бассейны и корты' },
      { src: P.issyk_kul_2, caption: 'Берег озера' },
    ],
    nearby: [
      { name: 'Пляж посёлка', minutes: 2, by: 'walk' },
      { name: 'Центр Чолпон-Аты', minutes: 10, by: 'car' },
      { name: 'Ущелье Григорьевское', minutes: 35, by: 'car' },
      { name: 'Аэропорт «Иссык-Куль»', minutes: 20, by: 'car' },
    ],
    progress: DOCS_PROGRESS(['Ноябрь 2026', 'Октябрь 2026', 'Сентябрь 2026']),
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
    floors: '18',
    flats: 0,
    ceiling: '3,6 м',
    about: [
      'BAITECH Плаза — бизнес-центр класса А с торговой галереей на первых этажах. Офисы от 50 м² до целых этажей, с отделкой или в shell & core.',
      'На крыше — терраса для арендаторов с видом на город и горы, в подземном паркинге — 400 машино-мест.',
    ],
    highlights: [
      { title: 'Офисы класса А', text: 'Свободные планировки, потолки 3,6 м, центральное кондиционирование и резервное питание.', image: P.facade_gold },
      { title: 'Ритейл', text: 'Торговые помещения с витринами на улицу Киевская и отдельными входами.', image: P.facade_night },
      { title: 'Терраса', text: 'Озеленённая кровля для отдыха и мероприятий арендаторов.', image: P.rooftop_2 },
    ],
    gallery: [
      { src: city, caption: 'Вечерний город' },
      { src: P.facade_gold, caption: 'Фасад' },
      { src: P.rooftop_1, caption: 'Терраса на крыше' },
      { src: P.parking_2, caption: 'Паркинг' },
    ],
    nearby: [
      { name: 'Площадь Ала-Тоо', minutes: 6, by: 'walk' },
      { name: 'Национальный банк', minutes: 5, by: 'walk' },
      { name: 'ГУМ', minutes: 3, by: 'car' },
      { name: 'Аэропорт «Манас»', minutes: 25, by: 'car' },
    ],
  },
]

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  building: 'Строится',
  ready: 'Сдан',
  presale: 'Старт продаж',
}

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)
