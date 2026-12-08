import { AnimatePresence, motion } from 'motion/react'
import { EASE_OUT } from '@/lib/motion'
import { PROPERTIES } from '@/features/catalog/data'
import { plural } from '@/features/catalog/format'
import { useCompare, useFavorites } from '@/features/catalog/useFavorites'
import PropertyCard from '@/features/catalog/components/PropertyCard'
import CatalogShell, { EmptyState } from '@/features/catalog/components/CatalogShell'

/** Избранное: объекты, отмеченные закладкой (хранятся в браузере) */
export default function Favorites() {
  const fav = useFavorites()
  const cmp = useCompare()
  const items = PROPERTIES.filter((p) => fav.ids.includes(p.id))

  return (
    <CatalogShell title="Избранное" sub={`${items.length} ${plural(items.length, ['объект', 'объекта', 'объектов'])}`}>
      {items.length === 0 ? (
        <EmptyState text="Отмечайте понравившиеся объекты закладкой — они появятся здесь" />
      ) : (
        <>
          <div className="mt-5 flex justify-end">
            <button type="button" onClick={fav.clear} className="text-[12px] text-blue hover:text-green">
              Очистить избранное
            </button>
          </div>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="flex"
                >
                  <PropertyCard
                    item={item}
                    view="grid"
                    currency="KGS"
                    favorite
                    onFavorite={fav.toggle}
                    compared={cmp.has(item.id)}
                    onCompare={cmp.toggle}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </CatalogShell>
  )
}
