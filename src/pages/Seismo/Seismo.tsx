import { useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { Plus } from 'lucide-react'
import { COMPANY } from '@/constants'
import { cn } from '@/lib/cn'
import { PHOTOS } from '@/assets/photos'
import SplitTitle from '@/components/motion/SplitTitle'
import LineReveal from '@/components/motion/LineReveal'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import CircleQuote from '@/components/sections/CircleQuote'
import FeatureRow from '@/components/sections/FeatureRow'
import MiniSlider from '@/components/sections/MiniSlider'
import NextSection from '@/components/layout/NextSection'

/** Слои защиты здания — подсвечиваются на схеме по мере прокрутки */
const LAYERS = [
  { title: 'Изыскания', text: 'Бурим скважины до 30 м и делаем микросейсморайонирование площадки: знаем, как поведёт себя именно этот грунт.' },
  { title: 'Фундамент', text: 'Монолитная плита толщиной до 1,4 м на сваях распределяет нагрузку и не даёт зданию «гулять» при толчках.' },
  { title: 'Каркас', text: 'Монолитный железобетонный каркас с диафрагмами жёсткости. Арматура класса А500С, бетон B35.' },
  { title: 'Демпферы', text: 'Сейсмоизолирующие опоры в основании гасят колебания: верх здания движется в разы меньше, чем грунт.' },
  { title: 'Мониторинг', text: 'Датчики в несущих конструкциях передают данные в диспетчерскую 24/7 — и после сдачи дома тоже.' },
]

const STATS = [
  { value: '9', unit: 'баллов', label: 'расчётная сейсмостойкость по шкале MSK-64' },
  { value: '1,4', unit: 'м', label: 'толщина фундаментной плиты' },
  { value: '24/7', unit: '', label: 'мониторинг несущих конструкций' },
]

const FAQ = [
  ['Что значит «9 баллов»?', 'Бишкек находится в зоне 9-балльной сейсмичности. Дома BAITECH рассчитаны на это значение с запасом: конструкции сохраняют несущую способность, а жители — возможность безопасно выйти.'],
  ['Кто проверяет расчёты?', 'Проект проходит государственную экспертизу и независимую проверку сейсмологов КНИИСС. Отчёты открыты для покупателей.'],
  ['Влияет ли защита на планировки?', 'Диафрагмы жёсткости спрятаны в межквартирных стенах и шахтах — внутри квартиры свободная планировка без лишних колонн.'],
  ['Что будет после землетрясения?', 'Диспетчерская получает данные с датчиков в первые секунды. При необходимости инженеры обследуют дом в течение суток.'],
]

/** Технологии: как BAITECH строит дома, устойчивые к землетрясениям */
export default function Seismo() {
  return (
    <div>
      <Helmet>
        <title>Сейсмостойкость — {COMPANY.name}</title>
        <meta name="description" content="Как BAITECH строит дома, рассчитанные на 9 баллов: изыскания, фундамент, каркас, сейсмоизоляция, мониторинг." />
      </Helmet>

      <Hero />

      <section className="grid gap-10 px-4 py-16 md:grid-cols-3 md:px-[8vw] md:py-28">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="border-t border-line pt-6">
            <p className="font-display text-[clamp(44px,5vw,72px)] font-light leading-none">
              <CountUp value={s.value} />
              {s.unit && <span className="ml-2 text-[0.4em]">{s.unit}</span>}
            </p>
            <p className="mt-3 text-[13px] text-muted">{s.label}</p>
          </Reveal>
        ))}
      </section>

      <Layers />

      <CircleQuote
        heading={['Безопасность', 'не видна']}
        quote="Лучшая защита — та, о которой жители не думают. Она просто работает."
      >
        <p>Мы закладываем сейсмостойкость в проект с первого дня, а не добавляем её в конце. Поэтому она не стоит покупателю ни квадратного метра.</p>
      </CircleQuote>

      <FeatureRow
        title="Контроль на стройке"
        media={<MiniSlider slides={[{ src: PHOTOS.construction_1, caption: 'Армирование плиты' }, { src: PHOTOS.construction_2, caption: 'Бетонирование каркаса' }, { src: PHOTOS.construction_3, caption: 'Монтаж опор' }]} corner="tr" />}
      >
        <p>Каждую партию бетона проверяет собственная лаборатория. Армирование принимают технадзор и проектировщик, а скрытые работы фиксируются на фото и видео — архив доступен покупателю.</p>
      </FeatureRow>

      <Faq />

      <NextSection to="/projects" title="Портфолио проектов" />
    </div>
  )
}

/** Обложка: сейсмограмма. При прокрутке амплитуда затухает — здание «гасит» толчки */
function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const amp = useTransform(scrollYProgress, [0, 0.8], [1, 0.08])
  const d = useTransform(amp, (a) => wave(a))

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-navy-deep text-white">
      <svg viewBox="0 0 1200 400" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 h-[46vh] w-full -translate-y-1/2" aria-hidden>
        <motion.path d={d} fill="none" stroke="var(--color-green)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <line x1="0" x2="1200" y1="200" y2="200" stroke="white" strokeOpacity="0.15" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-x-4 bottom-10 md:inset-x-[8vw] md:bottom-16">
        <p className="mb-3 text-[12px] uppercase tracking-[0.18em] text-white/70">Технологии BAITECH</p>
        <SplitTitle className="text-[clamp(40px,8vw,120px)] leading-[0.95]">Сейсмостойкость</SplitTitle>
        <Reveal delay={0.6} className="mt-5 max-w-[520px] text-[15px] text-white/85">
          <p>Дома, рассчитанные на 9 баллов. Прокрутите — и посмотрите, как конструкция гасит колебания.</p>
        </Reveal>
      </div>
    </section>
  )
}

// Псевдо-сейсмограмма: сумма синусов с затухающими пиками
function wave(a: number) {
  let s = 'M0 200'
  for (let x = 0; x <= 1200; x += 6) {
    const env = Math.exp(-(((x - 520) / 260) ** 2)) + 0.25
    const y = 200 + a * 170 * env * (Math.sin(x / 9) * 0.6 + Math.sin(x / 23 + 1) * 0.3 + Math.sin(x / 4.3) * 0.1)
    s += ` L${x} ${y.toFixed(1)}`
  }
  return s
}

/** Липкая схема здания слева, шаги справа; активный слой подсвечивается */
function Layers() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(LAYERS.length - 1, Math.max(0, Math.floor(v * LAYERS.length)))))

  return (
    <section ref={ref} className="bg-surface px-4 py-16 md:px-[8vw] md:py-24">
      <LineReveal lines={['Пять уровней', 'защиты']} className="mb-12 text-[clamp(30px,4vw,56px)]" />
      <div className="grid gap-10 md:grid-cols-2 md:gap-[6vw]">
        <div className="hidden md:block">
          <div className="sticky top-[20vh]">
            <Building active={active} />
          </div>
        </div>
        <ol>
          {LAYERS.map((l, i) => (
            <li
              key={l.title}
              className={cn('flex min-h-[40vh] flex-col justify-center border-t border-line py-8 transition-opacity duration-500 md:min-h-[60vh]', active === i ? 'opacity-100' : 'md:opacity-35')}
            >
              <span className="font-display text-[14px] text-green">0{i + 1}</span>
              <h3 className="mt-2 font-display text-[clamp(28px,3vw,44px)] font-light normal-case">{l.title}</h3>
              <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed">{l.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Схема здания в разрезе: грунт, сваи, плита, опоры, каркас, датчики */
function Building({ active }: { active: number }) {
  const on = (i: number) => (active === i ? 'var(--color-green)' : 'var(--color-navy)')
  const op = (i: number) => (active === i ? 1 : 0.35)
  return (
    <svg viewBox="0 0 400 520" className="mx-auto w-full max-w-[420px]" aria-label="Схема защиты здания">
      {/* 0 — грунт и скважины */}
      <g opacity={op(0)} style={{ transition: 'opacity .5s' }}>
        <rect x="0" y="430" width="400" height="90" fill={on(0)} opacity="0.12" />
        {[40, 120, 280, 360].map((x) => (
          <line key={x} x1={x} x2={x} y1="430" y2="520" stroke={on(0)} strokeDasharray="4 5" />
        ))}
      </g>
      {/* 1 — сваи и плита */}
      <g opacity={op(1)} style={{ transition: 'opacity .5s' }}>
        {[100, 160, 240, 300].map((x) => (
          <rect key={x} x={x - 5} y="425" width="10" height="80" fill={on(1)} />
        ))}
        <rect x="70" y="405" width="260" height="22" fill={on(1)} />
      </g>
      {/* 3 — сейсмоопоры */}
      <g opacity={op(3)} style={{ transition: 'opacity .5s' }}>
        {[105, 165, 235, 295].map((x) => (
          <g key={x}>
            <rect x={x - 14} y="388" width="28" height="16" rx="4" fill="none" stroke={on(3)} strokeWidth="2" />
            <line x1={x - 10} x2={x + 10} y1="396" y2="396" stroke={on(3)} />
          </g>
        ))}
      </g>
      {/* 2 — каркас */}
      <g opacity={op(2)} style={{ transition: 'opacity .5s' }} stroke={on(2)} strokeWidth="2" fill="none">
        <rect x="80" y="60" width="240" height="326" />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1="80" x2="320" y1={60 + (i + 1) * 40.75} y2={60 + (i + 1) * 40.75} strokeWidth="1" />
        ))}
        <line x1="160" x2="160" y1="60" y2="386" />
        <line x1="240" x2="240" y1="60" y2="386" />
        <path d="M80 60 L160 386 M320 60 L240 386" strokeWidth="1" strokeDasharray="3 4" />
      </g>
      {/* 4 — датчики */}
      <g opacity={op(4)} style={{ transition: 'opacity .5s' }}>
        {[
          [120, 100],
          [280, 182],
          [200, 264],
          [120, 345],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="5" fill={on(4)} />
            {active === 4 && (
              <circle cx={x} cy={y} r="5" fill="none" stroke={on(4)}>
                <animate attributeName="r" from="5" to="22" dur="1.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="1" to="0" dur="1.6s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        ))}
      </g>
    </svg>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="px-4 py-16 md:px-[8vw] md:py-24">
      <LineReveal lines={['Частые вопросы']} className="mb-10 text-[clamp(30px,4vw,56px)]" />
      <ul className="border-b border-line">
        {FAQ.map(([q, a], i) => (
          <li key={q} className="border-t border-line">
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[clamp(18px,2vw,24px)] font-light"
            >
              {q}
              <Plus size={22} strokeWidth={1.3} className={cn('shrink-0 transition-transform duration-300', open === i && 'rotate-45')} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="max-w-[720px] pb-6 text-[14px] leading-relaxed text-muted">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </section>
  )
}
