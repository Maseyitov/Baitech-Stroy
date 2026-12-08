// Собирает public/sitemap.xml из статических разделов и slug'ов в данных.
// Запуск: node scripts/sitemap.mjs (также автоматически перед сборкой — см. package.json "prebuild")
import { readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://baitech.kg'
const STATIC = ['/', '/podbor', '/projects', '/collection', '/commercial', '/metod', '/seismo', '/about', '/services',
  '/realizatsiya', '/service', '/news', '/careers', '/brokers', '/contacts']

// slug'и берём прямо из исходников данных, без запуска TypeScript
const slugs = (file, field = 'slug') =>
  [...readFileSync(new URL(`../src/data/${file}`, import.meta.url), 'utf8').matchAll(new RegExp(`${field}: '([^']+)'`, 'g'))].map((m) => m[1])

const urls = [
  ...STATIC,
  ...slugs('projects.ts').map((s) => `/projects/${s}`),
  ...slugs('collection.ts').map((s) => `/collection/${s}`),
  ...slugs('news.ts').map((s) => `/news/${s}`),
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml: ${urls.length} адресов`)
