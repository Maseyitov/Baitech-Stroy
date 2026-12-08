export const COMPANY = {
  name: 'BAITECH STROY',
  phone: '+996 000 000 000',
  phoneHref: 'tel:+996000000000',
  email: 'info@example.com',
  address: 'г. Бишкек, ул. Примерная, 1',
  legal: '© 2026 BAITECH STROY. Все права защищены.',
  /** Мессенджеры для плавающей кнопки связи — замени на настоящие */
  telegram: 'https://t.me/baitech_stroy',
  whatsapp: 'https://wa.me/996000000000',
}

/** Страница подбора недвижимости (кнопки «Выбрать объект») */
export const CATALOG_PATH = '/podbor'

/** Главные разделы — крупно в меню */
export const NAV_LINKS = [
  { to: CATALOG_PATH, label: 'Выбор недвижимости' },
  { to: '/projects', label: 'Проекты' },
  { to: '/collection', label: 'Коллекция' },
  { to: '/commercial', label: 'Коммерция' },
  { to: '/metod', label: 'Метод BAITECH' },
  { to: '/seismo', label: 'Сейсмостойкость' },
]

/** Второстепенные — мелко, отдельной колонкой */
export const NAV_SECONDARY = [
  { to: '/about', label: 'О компании' },
  { to: '/realizatsiya', label: 'Реализация' },
  { to: '/services', label: 'Услуги' },
  { to: '/service', label: 'Сервис для жителей' },
  { to: '/news', label: 'Новости' },
  { to: '/careers', label: 'Карьера' },
  { to: '/brokers', label: 'Брокерам' },
  { to: '/contacts', label: 'Контакты' },
]

export const FOOTER_LEFT = [
  { to: '/projects', label: 'Проекты' },
  { to: '/collection', label: 'Коллекция' },
  { to: '/commercial', label: 'Коммерция' },
  { to: '/metod', label: 'Метод BAITECH' },
  { to: '/seismo', label: 'Сейсмостойкость' },
]

export const FOOTER_RIGHT = [
  { to: '/about', label: 'О компании' },
  { to: '/service', label: 'Сервис' },
  { to: '/news', label: 'Новости' },
  { to: '/careers', label: 'Вакансии' },
  { to: '/brokers', label: 'Брокерам' },
  { to: '/contacts', label: 'Контакты' },
]

export const SOCIALS = [
  { label: 'Instagram', short: 'IG', href: '#' },
  { label: 'Telegram', short: 'TG', href: '#' },
  { label: 'WhatsApp', short: 'WA', href: '#' },
]
