import { useEffect, useState, type ReactNode } from 'react'
import { PlayedContext } from './pageScopeContext'

/** Страницы, которые уже показывались. Живёт, пока вкладка не обновлена (F5) или не закрыта. */
const visited = new Set<string>()

/**
 * Оборачивает страницу. Запоминает, что она уже была показана, чтобы при возвращении
 * на неё (без обновления сайта) анимации появления не проигрывались заново.
 */
export default function PageScope({ path, children }: { path: string; children: ReactNode }) {
  // Снимок берём один раз при открытии страницы, чтобы он не менялся, пока страница на экране
  const [played] = useState(() => visited.has(path))

  useEffect(
    () => () => {
      visited.add(path)
    },
    [path],
  )

  return <PlayedContext.Provider value={played}>{children}</PlayedContext.Provider>
}