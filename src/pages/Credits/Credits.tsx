import { Helmet } from 'react-helmet-async'
import { COMPANY } from '@/constants'
import { PHOTO_CREDITS } from '@/data/photoCredits'

/** Авторы фото со свободными лицензиями — этого требует лицензия CC BY. */
export default function Credits() {
  return (
    <section className="px-4 py-14 md:px-[8vw] md:py-20">
      <Helmet>
        <title>Авторы фото — {COMPANY.name}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <h1 className="text-[32px] md:text-[48px]">Авторы фото</h1>
      <p className="mt-4 max-w-[640px] text-[13px] text-muted">
        На сайте временно используются фотографии с Wikimedia Commons под свободными лицензиями. Подписи к фото на сайте
        условные и не описывают реальные объекты на снимках.
      </p>
      <ul className="mt-10 divide-y divide-line border-y border-line text-[13px]">
        {PHOTO_CREDITS.map((c) => (
          <li key={c.file} className="grid gap-1 py-3 md:grid-cols-[minmax(0,1fr)_180px_120px] lg:grid-cols-[minmax(0,1fr)_220px_140px] md:gap-6">
            <a href={c.url} target="_blank" rel="noreferrer" className="min-w-0 truncate hover:text-green">
              {c.title}
            </a>
            <span className="min-w-0 truncate text-muted">{c.author}</span>
            <span className="text-muted">{c.license}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
