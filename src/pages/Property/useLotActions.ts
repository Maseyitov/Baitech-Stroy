import { useState } from 'react'
import { CATALOG_PATH } from '@/constants'
import type { Project } from '@/data/projects'
import type { Property } from '@/features/catalog/types'
import { lotTitle } from '@/features/catalog/lot'
import { useFavorites } from '@/features/catalog/useFavorites'
import { useLeadModal } from '@/components/forms/leadModalContext'

/** Действия страницы объекта — общие для десктопа и телефона */
export function useLotActions(item: Property, project?: Project) {
  const openLead = useLeadModal()
  const fav = useFavorites()
  const [copied, setCopied] = useState(false)
  const title = lotTitle(item)
  const subject = `${title}, ${project?.name ?? ''}`

  const kind = item.kind === 'commercial' ? '&kind=commercial' : ''
  const links = {
    /** ← N-й этаж: подбор по этому проекту и этажу */
    floor: `${CATALOG_PATH}?project=${item.projectId}&floor=${item.floor}-${item.floor}${kind}`,
    /** «По параметрам»: тот же проект и тип */
    params: `${CATALOG_PATH}?project=${item.projectId}&type=${encodeURIComponent(item.type)}${kind}`,
    sameType: `${CATALOG_PATH}?type=${encodeURIComponent(item.type)}${kind}`,
  }

  return {
    title,
    links,
    favorite: fav.has(item.id),
    favoritesCount: fav.ids.length,
    toggleFavorite: () => fav.toggle(item.id),
    copied,
    consult: () => openLead({ title: 'Получить консультацию', subject, text: 'Менеджер перезвонит, ответит на вопросы и подберёт удобное время просмотра.' }),
    presentation: () =>
      openLead({ title: 'Скачать презентацию', subject, text: 'Отправим презентацию объекта с планировками и ценами в мессенджер или на почту.' }),
    installment: () =>
      openLead({ title: 'Купить в рассрочку', subject, text: 'Беспроцентная рассрочка до 36 месяцев от застройщика. Рассчитаем график платежей под вас.' }),
    request: () => openLead({ title: 'Оставить заявку', subject, text: 'Подберём варианты объединения или похожие лоты и вернёмся с предложением.' }),
    book: () => openLead({ title: 'Забронировать', subject, text: 'Менеджер перезвонит и закрепит объект за вами на 3 дня.' }),
    visit: () => openLead({ title: 'Запись на просмотр', subject }),
    share: async () => {
      const url = window.location.href
      try {
        if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
          await navigator.share({ title: subject, url })
          return
        }
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {
        /* пользователь закрыл окно «поделиться» или буфер недоступен */
      }
    },
  }
}

export type LotActions = ReturnType<typeof useLotActions>
