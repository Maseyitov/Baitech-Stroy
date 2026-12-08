import { lazy, Suspense, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { COMPANY } from '@/constants'
import { cn } from '@/lib/cn'
import PageHeader from '@/components/sections/PageHeader'
import Reveal from '@/components/motion/Reveal'
import LeadSection from '@/components/forms/LeadSection'

const PinMap = lazy(() => import('@/components/ui/PinMap'))

const OFFICES = [
  { id: 'main', name: 'Главный офис', address: COMPANY.address, hours: 'Пн–Пт 9:00–18:00', coords: [42.8746, 74.6122] as [number, number] },
  { id: 'sales', name: 'Офис продаж и шоурум', address: 'Бишкек, ул. Ахунбаева, 119', hours: 'Ежедневно 10:00–20:00', coords: [42.8432, 74.6151] as [number, number] },
  { id: 'issyk', name: 'Офис на Иссык-Куле', address: 'Чолпон-Ата, ул. Советская, 4', hours: 'Май–сентябрь, ежедневно 10:00–19:00', coords: [42.6491, 77.0828] as [number, number] },
]

/** Контакты: офисы, карта, форма */
export default function Contacts() {
  const [active, setActive] = useState(OFFICES[1].id)
  const office = OFFICES.find((o) => o.id === active)!
  const pins = useMemo(() => OFFICES.map((o) => ({ id: o.id, name: o.name, coords: o.coords })), [])

  return (
    <div>
      <Helmet>
        <title>Контакты — {COMPANY.name}</title>
      </Helmet>
      <PageHeader title="Контакты" />

      <section className="grid gap-8 px-4 pb-16 md:grid-cols-[1fr_1.6fr] md:gap-[4vw] md:px-[3vw] md:pb-24">
        <div className="md:pl-[5vw]">
          <Reveal className="space-y-4 text-[15px]">
            <a href={COMPANY.phoneHref} className="flex items-center gap-3 font-display text-[clamp(24px,2.4vw,32px)] font-light hover:text-green">
              <Phone size={20} strokeWidth={1.4} />
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 hover:text-green">
              <Mail size={18} strokeWidth={1.4} />
              {COMPANY.email}
            </a>
          </Reveal>
          <ul className="mt-10 border-b border-line">
            {OFFICES.map((o) => (
              <li key={o.id} className="border-t border-line">
                <button
                  type="button"
                  aria-pressed={active === o.id}
                  onClick={() => setActive(o.id)}
                  className={cn('w-full py-5 text-left transition-colors', active === o.id ? 'text-navy' : 'text-muted hover:text-navy')}
                >
                  <span className="flex items-center gap-2 font-display text-[20px] font-light">
                    <span className={cn('h-2 w-2 rounded-full transition-colors', active === o.id ? 'bg-green' : 'bg-line')} />
                    {o.name}
                  </span>
                  <span className="mt-2 flex items-start gap-2 text-[13px]">
                    <MapPin size={14} className="mt-0.5 shrink-0" />
                    {o.address}
                  </span>
                  <span className="mt-1 flex items-start gap-2 text-[13px]">
                    <Clock size={14} className="mt-0.5 shrink-0" />
                    {o.hours}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Suspense fallback={<div className="h-[480px] animate-pulse rounded-2xl bg-surface" />}>
          <PinMap pins={pins} focus={office.coords} zoom={14} label="Офисы BAITECH" className="h-[420px] overflow-hidden rounded-tl-[clamp(40px,6vw,90px)] md:h-[600px]" />
        </Suspense>
      </section>

      <LeadSection title={['Напишите', 'нам']} text="Ответим в течение часа в рабочее время." subject="Контакты" />
    </div>
  )
}
