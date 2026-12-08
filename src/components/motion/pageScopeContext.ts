import { createContext, useContext } from 'react'

export const PlayedContext = createContext(false)

/** true — эту страницу уже открывали: анимации появления не нужны, всё показывается сразу */
export const useAlreadyPlayed = () => useContext(PlayedContext)
