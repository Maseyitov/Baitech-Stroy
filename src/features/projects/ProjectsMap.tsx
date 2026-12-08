import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { cn } from '@/lib/cn'
import type { Project } from '@/data/projects'

type Props = {
  projects: Project[]
  className?: string
  /** Приблизить к одному проекту (страница проекта) */
  focus?: Project
}

/**
 * Карта с метками проектов (Leaflet + светлая подложка CARTO, ключ не нужен).
 * Клик по метке открывает страницу проекта.
 */
export default function ProjectsMap({ projects, className, focus }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!box.current) return
    const map = L.map(box.current, { scrollWheelZoom: false, zoomControl: false, attributionControl: true })
    L.control.zoom({ position: 'bottomright' }).addTo(map)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map)

    const markers = projects.map((p) => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="map-pin" style="--pin:${p.color}"><span></span>${p.name}</div>`,
        iconSize: [0, 0],
      })
      return L.marker(p.coords, { icon, title: p.name, keyboard: true })
        .on('click', () => navigate(`/projects/${p.slug}`))
        .addTo(map)
    })

    if (focus) map.setView(focus.coords, 15)
    else if (markers.length) map.fitBounds(L.featureGroup(markers).getBounds().pad(0.25), { maxZoom: 13 })

    return () => {
      map.remove()
    }
  }, [projects, focus, navigate])

  return <div ref={box} className={cn('z-0 bg-surface', className)} role="region" aria-label="Карта проектов" />
}
