import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { CATALOG_PATH } from '@/constants'
import SplitTitle from '@/components/motion/SplitTitle'
import Reveal from '@/components/motion/Reveal'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col justify-center px-4 py-20 md:px-[8vw]">
      <Helmet>
        <title>Страница не найдена</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <p className="font-display text-[clamp(80px,16vw,220px)] font-light leading-none text-navy/10">404</p>
      <SplitTitle className="-mt-[0.4em] text-[clamp(30px,5vw,64px)]">
        Страница не найдена
      </SplitTitle>
      <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="rounded-full bg-navy px-7 py-4 text-[13px] text-white transition-colors hover:bg-green">
          На главную
        </Link>
        <Link to={CATALOG_PATH} className="rounded-full border border-navy px-7 py-4 text-[13px] transition-colors hover:bg-navy hover:text-white">
          Выбрать объект
        </Link>
      </Reveal>
    </section>
  )
}
