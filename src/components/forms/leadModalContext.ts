import { createContext, useContext } from 'react'

export type LeadRequest = { title: string; subject?: string; text?: string }

export const LeadModalContext = createContext<(req?: Partial<LeadRequest>) => void>(() => {})

/** Открыть окно заявки откуда угодно: openLead({ title: 'Записаться на просмотр', subject: 'Арча Хаус' }) */
export const useLeadModal = () => useContext(LeadModalContext)
