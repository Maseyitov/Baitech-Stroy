import { useCallback, useSyncExternalStore } from 'react'

/**
 * Список id в localStorage, общий для всех компонентов вкладки (и других вкладок).
 * Карточка, шапка и страница «Избранное» видят одно и то же без контекста.
 */
function createListStore(key: string, max = Infinity) {
  const listeners = new Set<() => void>()
  const read = (): string[] => {
    try {
      const v = JSON.parse(localStorage.getItem(key) ?? '[]')
      return Array.isArray(v) ? v : []
    } catch {
      return []
    }
  }
  let ids = read()
  const emit = () => listeners.forEach((l) => l())
  const set = (next: string[]) => {
    ids = next
    try {
      localStorage.setItem(key, JSON.stringify(ids))
    } catch {
      /* приватный режим — просто не сохраняем */
    }
    emit()
  }
  if (typeof window !== 'undefined')
    window.addEventListener('storage', (e) => {
      if (e.key === key) {
        ids = read()
        emit()
      }
    })

  return {
    subscribe: (l: () => void) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    get: () => ids,
    /** false — если список полон и добавить нельзя */
    toggle: (id: string) => {
      if (ids.includes(id)) set(ids.filter((x) => x !== id))
      else if (ids.length < max) set([...ids, id])
      else return false
      return true
    },
    clear: () => set([]),
    max,
  }
}

const favorites = createListStore('baitech:favorites')
const compare = createListStore('baitech:compare', 4)

function useListStore(store: ReturnType<typeof createListStore>) {
  const ids = useSyncExternalStore(store.subscribe, store.get, store.get)
  const has = useCallback((id: string) => ids.includes(id), [ids])
  return { ids, has, toggle: store.toggle, clear: store.clear, max: store.max }
}

/** Избранное хранится в браузере посетителя */
export const useFavorites = () => useListStore(favorites)

/** Сравнение — до 4 объектов */
export const useCompare = () => useListStore(compare)
