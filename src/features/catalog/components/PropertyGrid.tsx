import type { Property } from '../types'
import { useCompare, useFavorites } from '../useFavorites'
import PropertyCard from './PropertyCard'

/** Сетка карточек объектов с избранным и сравнением — для страниц коллекции, коммерции и т. п. */
export default function PropertyGrid({ items }: { items: Property[] }) {
  const fav = useFavorites()
  const cmp = useCompare()
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
      {items.map((p) => (
        <div key={p.id} className="flex">
          <PropertyCard
            item={p}
            view="grid"
            currency="KGS"
            favorite={fav.has(p.id)}
            onFavorite={fav.toggle}
            compared={cmp.has(p.id)}
            onCompare={cmp.toggle}
          />
        </div>
      ))}
    </div>
  )
}
