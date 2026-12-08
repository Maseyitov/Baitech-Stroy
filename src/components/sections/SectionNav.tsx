import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { scrollToTarget, useLenis } from '@/components/motion/lenisContext'

export type SectionLink = { id: string; label: string }

/**
 * Подменю разделов страницы. Сначала стоит под заголовком, при прокрутке прилипает под шапкой.
 * Подчёркивает раздел, который сейчас на экране; по клику плавно доезжает до него.
 * Разделы ищутся по id — у каждого блока должен быть id из списка.
 */
export default function SectionNav({ items }: { items: SectionLink[] }) {
  const [active, setActive] = useState(items[0]?.id)
  const [stuck, setStuck] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()

  // Какой раздел пересекает середину экрана — тот и активный
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  // Невидимая метка над меню: ушла за верх экрана — значит, меню прилипло
  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting), { rootMargin: '-61px 0px 0px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // На телефоне меню прокручивается вбок — держим активный пункт на виду
  useEffect(() => {
    const list = listRef.current
    const btn = list?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (list && btn) list.scrollTo({ left: btn.offsetLeft - list.clientWidth / 2 + btn.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <>
      <div ref={sentinel} aria-hidden="true" />
      <nav
        aria-label="Разделы страницы"
        className={cn(
          'sticky top-[60px] z-20 transition-[background-color,box-shadow] duration-500',
          stuck ? 'bg-white/95 shadow-[0_10px_30px_rgba(14,46,91,0.07)] backdrop-blur' : 'bg-transparent',
        )}
      >
        <div
          ref={listRef}
          className={cn(
            'flex gap-8 overflow-x-auto px-4 [scrollbar-width:none] md:justify-between md:gap-6 md:px-[8vw]',
            stuck ? 'py-3' : 'py-5',
          )}
        >
          {items.map((item) => {
            const on = item.id === active
            return (
              <a
                key={item.id}
                data-id={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTarget(lenis, `#${item.id}`, -125)
                }}
                aria-current={on ? 'true' : undefined}
                className={cn('relative shrink-0 whitespace-nowrap pb-2 text-[13px] transition-colors hover:text-green', on ? 'text-navy' : 'text-navy/80')}
              >
                {item.label}
                <span className={cn('absolute inset-x-0 bottom-0 h-px bg-navy/25 transition-opacity', stuck && 'opacity-0')} />
                {on && (
                  <motion.span layoutId="section-nav-line" className="absolute inset-x-0 bottom-0 h-[2px] bg-navy" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                )}
              </a>
            )
          })}
        </div>
      </nav>
    </>
  )
}
