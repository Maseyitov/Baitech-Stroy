import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { COMPANY, CATALOG_PATH } from '@/constants'
import ListLinks from './ListLinks'

/** Общая обёртка страниц подбора: заголовок, крошки, ссылки на избранное и сравнение */
export default function CatalogShell({ title, sub, children }: { title: string; sub?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-60px)] bg-surface px-4 pb-16 pt-6 md:px-[3vw]">
      <Helmet>
        <title>
          {title} — {COMPANY.name}
        </title>
      </Helmet>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-normal md:text-[32px]">{title}</h1>
          {sub && <p className="mt-1 font-display text-[20px] font-light text-muted md:text-[24px]">{sub}</p>}
        </div>
        <div className="flex flex-col items-end gap-3 pt-2">
          <nav aria-label="Хлебные крошки" className="text-[11px] text-muted">
            <Link to="/" className="hover:text-blue">
              Главная
            </Link>
            <span className="mx-1.5">·</span>
            <Link to={CATALOG_PATH} className="hover:text-blue">
              Выбор недвижимости
            </Link>
            <span className="mx-1.5">·</span>
            <span className="text-navy">{title}</span>
          </nav>
          <ListLinks />
        </div>
      </div>
      {children}
    </div>
  )
}

/** Пустой список: подсказка и ссылка в подбор */
export function EmptyState({ text }: { text: string }) {
  return (
    <div className="mt-6 rounded-xl bg-white px-6 py-16 text-center">
      <p className="text-[15px]">{text}</p>
      <Link
        to={CATALOG_PATH}
        className="mt-5 inline-block rounded-lg bg-navy px-5 py-2.5 text-[12px] text-white transition-colors hover:bg-green"
      >
        Перейти к подбору
      </Link>
    </div>
  )
}
