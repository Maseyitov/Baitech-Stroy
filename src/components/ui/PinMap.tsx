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
}

/**
 * Карта с метками (Leaflet + светлая подложка CARTO, ключ не нужен).
 * Метка с `to` ведёт на страницу по клику.
 */
export default function PinMap({ pins, className, focus, zoom = 15, label = 'Карта' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!box.current) return
    const map = L.map(box.current, { scrollWheelZoom: false, zoomControl: false })
    L.control.zoom({ position: 'bottomright' }).addTo(map)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)

    const markers = pins.map((p) => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="map-pin" style="--pin:${p.color ?? 'var(--color-green)'}"><span></span>${p.name}</div>`,
        iconSize: [0, 0],
      })
      const m = L.marker(p.coords, { icon, title: p.name, keyboard: true }).addTo(map)
      const to = p.to
      if (to) m.on('click', () => navigate(to))
      return m
    })

    if (focus) map.setView(focus, zoom)
    else if (markers.length) map.fitBounds(L.featureGroup(markers).getBounds().pad(0.25), { maxZoom: 13 })

    return () => {
      map.remove()
    }
  }, [pins, focus, zoom, navigate])

  return <div ref={box} className={cn('z-0 bg-surface', className)} role="region" aria-label={label} />
}
