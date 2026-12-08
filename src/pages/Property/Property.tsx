import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { COMPANY } from '@/constants'
import { projectBySlug } from '@/data/projects'
import { PROPERTIES } from '@/features/catalog/data'
import { formatNumber } from '@/features/catalog/format'
import { idFromSlug, lotHeadline, propertyPath } from '@/features/catalog/lot'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import NotFound from '@/pages/NotFound/NotFound'
import LotDesktop from './LotDesktop'
import LotMobile from './LotMobile'
import { useLotActions } from './useLotActions'

/**
 * Страница лота — по образцу карточки Sminex:
 * на десктопе двухстрочная шапка с карточкой цены, боковое меню разделов и полноэкранные секции,
 * на телефоне — лента карточек с вкладками, аккордеонами и похожими лотами.
 */
export default function Property() {
  const { id = '' } = useParams()
  const item = PROPERTIES.find((p) => p.id === idFromSlug(id))
  if (!item) return <NotFound />
  // Старые или неполные адреса (/podbor/obj-12) ведут на полный
  const canonical = propertyPath(item)
  if (`/podbor/${id}` !== canonical) return <Navigate to={canonical} replace />
  return <Lot key={item.id} item={item} />
}

function Lot({ item }: { item: (typeof PROPERTIES)[number] }) {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const project = projectBySlug(item.projectId)
  const actions = useLotActions(item, project)

  const similar = useMemo(
    () =>
      PROPERTIES.filter((p) => p.id !== item.id && p.kind === item.kind && !p.reserved)
        // Ближе по площади, и тот же проект в приоритете
        .map((p) => ({ p, score: Math.abs(p.area - item.area) - (p.projectId === item.projectId ? 50 : 0) + (p.type === item.type ? 0 : 400) }))
        .sort((a, b) => a.score - b.score)
        .map(({ p }) => p)
        .slice(0, 3),
    [item],
  )

  const props = { item, project, similar, actions }

  return (
    <>
      <Helmet>
        <title>
          {actions.title} — {project?.name} — {COMPANY.name}
        </title>
        <meta name="description" content={`${lotHeadline(item)}. ${formatNumber(item.area)} м², ${item.floor} этаж. ${project?.tagline ?? ''}`} />
        <link rel="canonical" href={`https://baitech.kg${propertyPath(item)}`} />
      </Helmet>
      {desktop ? <LotDesktop {...props} /> : <LotMobile {...props} />}
    </>
  )
}
