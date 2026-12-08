import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Currency, FilterState, Kind, SortKey, ViewMode } from './types'
import { PROPERTIES } from './data'
import { PAGE_SIZE } from './options'
import { applyFilters, countActive, createFilters, filtersToParams, getBounds, paramsToFilters, sortItems } from './filters'

/** Вся логика страницы подбора: состояние фильтров, сортировка, вид, «показать ещё». */
export function useCatalog() {
  const [params, setParams] = useSearchParams()
  // Начальное состояние — из адреса (?project=ala-too-residence&bedrooms=2,3&area=60-120...)
  const [initial] = useState(() => paramsToFilters(params))
  const [filters, setFilters] = useState<FilterState>(initial.filters)
  const [sort, setSort] = useState<SortKey>(initial.sort)
  const [view, setView] = useState<ViewMode>('grid')
  const [currency, setCurrency] = useState<Currency>('KGS')
  const [limit, setLimit] = useState(PAGE_SIZE)

  // Ползунки двигаются плавно, а тяжёлая фильтрация догоняет
  const deferred = useDeferredValue(filters)

  // Обратно в адрес — с задержкой, чтобы ползунки не засоряли историю; replace, чтобы «Назад» уводил со страницы
  useEffect(() => {
    const t = setTimeout(() => {
      const next = filtersToParams(deferred, sort).toString()
      if (next !== window.location.search.slice(1)) setParams(next, { replace: true, preventScrollReset: true })
    }, 300)
    return () => clearTimeout(t)
  }, [deferred, sort, setParams])

  const bounds = useMemo(() => getBounds(PROPERTIES.filter((p) => p.kind === filters.kind)), [filters.kind])
  const results = useMemo(() => sortItems(applyFilters(PROPERTIES, deferred), sort), [deferred, sort])

  const update = (patch: Partial<FilterState>) => {
    setFilters((f) => ({ ...f, ...patch }))
    setLimit(PAGE_SIZE)
  }

  const setKind = (kind: Kind) => {
    // У жилой и коммерческой разные типы и диапазоны — начинаем с чистого листа, оставив общие настройки
    setFilters((f) => ({ ...createFilters(kind), hideReserved: f.hideReserved }))
    setLimit(PAGE_SIZE)
  }

  const reset = () => setKind(filters.kind)

  return {
    filters,
    update,
    setKind,
    reset,
    activeCount: countActive(filters),
    bounds,
    results,
    visible: results.slice(0, limit),
    hasMore: results.length > limit,
    showMore: () => setLimit((l) => l + PAGE_SIZE),
    isStale: deferred !== filters,
    sort,
    setSort: (s: SortKey) => {
      setSort(s)
      setLimit(PAGE_SIZE)
    },
    view,
    setView,
    currency,
    setCurrency,
  }
}

export type Catalog = ReturnType<typeof useCatalog>
