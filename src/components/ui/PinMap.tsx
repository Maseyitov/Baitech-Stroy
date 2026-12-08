import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { cn } from '@/lib/cn'

export type Pin = { id: string; name: string; coords: [number, number]; color?: string; /** Куда вести по клику */ to?: string }

type Props = {
  pins: Pin[]
  className?: string
  /** Приблизить к одной точке */
  focus?: [number, number]
  zoom?: number
  label?: string
  /** 'letter' — круглая метка с первой буквой, как у Sminex; подпись видна при наведении */
  variant?: 'label' | 'letter'
  /** Подсвеченная метка (например, проект под курсором в списке) */
  activeId?: string | null
  onHover?: (id: string | null) => void
}

/**
 * Карта с метками (Leaflet + светлая подложка CARTO, ключ не нужен).
 * Метка с `to` ведёт на страницу по клику.
 */
export default function PinMap({ pins, className, focus, zoom = 15, label = 'Карта', variant = 'label', activeId, onHover }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const markersRef = useRef(new Map<string, L.Marker>())
  const hoverRef = useRef(onHover)
  useEffect(() => {
    hoverRef.current = onHover
  })
  const navigate = useNavigate()

  useEffect(() => {
    if (!box.current) return
    const map = L.map(box.current, { scrollWheelZoom: false, zoomControl: false })
    L.control.zoom({ position: 'topright' }).addTo(map)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)

    const markers = pins.map((p) => {
      const icon = L.divIcon({
        className: '',
        html:
          variant === 'letter'
            ? `<div class="map-pin-letter" style="--pin:${p.color ?? 'var(--color-green)'}"><b>${p.name.charAt(0)}</b><em>${p.name}</em></div>`
            : `<div class="map-pin" style="--pin:${p.color ?? 'var(--color-green)'}"><span></span>${p.name}</div>`,
        iconSize: [0, 0],
      })
      const m = L.marker(p.coords, { icon, title: p.name, keyboard: true }).addTo(map)
      const to = p.to
      if (to) m.on('click', () => navigate(to))
      m.on('mouseover', () => hoverRef.current?.(p.id))
      m.on('mouseout', () => hoverRef.current?.(null))
      markersRef.current.set(p.id, m)
      return m
    })

    if (focus) map.setView(focus, zoom)
    else if (markers.length) map.fitBounds(L.featureGroup(markers).getBounds().pad(0.25), { maxZoom: 13 })

    // Контейнер меняет размер (карта развёрнута) — Leaflet должен перерисовать плитки
    const ro = new ResizeObserver(() => map.invalidateSize())
    ro.observe(box.current)
    const markersMap = markersRef.current

    return () => {
      ro.disconnect()
      markersMap.clear()
      map.remove()
    }
  }, [pins, focus, zoom, navigate, variant])

  // Подсветка без пересоздания карты
  useEffect(() => {
    markersRef.current.forEach((m, id) => {
      const el = m.getElement()
      el?.classList.toggle('is-active', id === activeId)
      m.setZIndexOffset(id === activeId ? 1000 : 0)
    })
  }, [activeId, pins])

  return <div ref={box} className={cn('z-0 bg-surface', className)} role="region" aria-label={label} />
}
