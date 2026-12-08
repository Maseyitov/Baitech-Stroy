import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, useScroll } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { COMPANY } from '@/constants'
import { NEWS, formatDate, newsBySlug } from '@/data/news'
import Photo from '@/components/ui/Photo'
import Reveal from '@/components/motion/Reveal'
import NextSection from '@/components/layout/NextSection'
import NotFound from '@/pages/NotFound/NotFound'

/** Статья: полоса прогресса чтения, обложка с параллаксом, ссылка на следующую новость */
export default function NewsArticle() {
  const { slug = '' } = useParams()
  const n = newsBySlug(slug)
  const { scrollYProgress } = useScroll()
  if (!n) return <NotFound />
  const next = NEWS[(NEWS.indexOf(n) + 1) % NEWS.length]

  return (
    <article>
      <Helmet>
        <title>
          {n.title} — {COMPANY.name}
        </title>
        <meta name="description" content={n.lead} />
      </Helmet>
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-green" />

      <header className="mx-auto max-w-[900px] px-4 pb-10 pt-12 md:pt-20">
        <Link to="/news" className="inline-flex items-center gap-2 text-[13px] text-muted hover:text-blue">
          <ArrowLeft size={15} /> Все новости
        </Link>
        <p className="mt-8 text-[12px] text-muted">
          {formatDate(n.date)} · <span className="text-green">{n.category}</span>
        </p>
        <Reveal>
          <h1 className="mt-3 font-display text-[clamp(32px,5vw,64px)] font-light normal-case leading-[1.05]">{n.title}</h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 text-[18px] leading-relaxed">{n.lead}</p>
        </Reveal>
      </header>

      <div className="px-4 md:px-[3vw]">
        <Photo src={n.image} alt={n.title} parallax eager className="aspect-[16/9] rounded-tr-[clamp(40px,7vw,110px)] md:aspect-[21/9]" />
      </div>

      <Reveal className="prose-text mx-auto max-w-[720px] px-4 py-14 text-[16px] leading-[1.75] md:py-20">
        {n.body.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </Reveal>

      <NextSection to={`/news/${next.slug}`} title={next.title} />
    </article>
  )
}
