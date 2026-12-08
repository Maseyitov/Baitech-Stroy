import { Link } from 'react-router-dom'
import { Bookmark, GitCompareArrows } from 'lucide-react'
import { useCompare, useFavorites } from '../useFavorites'

/** Ссылки «Избранное» и «Сравнение» со счётчиками */
export default function ListLinks() {
  const fav = useFavorites()
  const cmp = useCompare()
  const items = [
    { to: '/podbor/favorite', label: 'Избранное', n: fav.ids.length, Icon: Bookmark },
    { to: '/podbor/compare', label: 'Сравнение', n: cmp.ids.length, Icon: GitCompareArrows },
  ]
  return (
    <div className="flex gap-2">
      {items.map(({ to, label, n, Icon }) => (
        <Link
          key={to}
          to={to}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] transition-colors hover:border-navy"
        >
          <Icon size={13} />
          {label}
          {n > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-green px-1 text-[10px] text-white">{n}</span>}
        </Link>
      ))}
    </div>
  )
}
