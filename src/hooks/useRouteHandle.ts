import { useMatches } from 'react-router-dom'

/** Настройки страницы, которые задаются в routes через handle */
export type RouteHandle = {
  /** Не показывать футер (подбор, похожие на приложение страницы) */
  hideFooter?: boolean
  /** Шапка не прячется при прокрутке (на странице есть липкое подменю) */
  pinHeader?: boolean
  /** Своя шапка у страницы (карточка объекта) — общую не показываем */
  hideHeader?: boolean
  /** Футер только на телефоне и планшете (на десктопе страница — как приложение) */
  footerMobileOnly?: boolean
}

/** Собирает handle всех совпавших маршрутов (вложенный маршрут перекрывает родителя) */
export function useRouteHandle(): RouteHandle {
  return useMatches().reduce<RouteHandle>((acc, m) => ({ ...acc, ...(m.handle as RouteHandle | undefined) }), {})
}
