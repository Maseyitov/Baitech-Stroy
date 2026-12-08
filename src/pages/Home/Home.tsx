import { Helmet } from 'react-helmet-async'
import { COMPANY } from '@/constants'
import HeroSection from '@/features/home/HeroSection'
import IntroSection from '@/features/home/IntroSection'
import ProjectsCountSection from '@/features/home/ProjectsCountSection'
import PromiseSection from '@/features/home/PromiseSection'
import CareSection from '@/features/home/CareSection'
import ComfortSection from '@/features/home/ComfortSection'
import TrustSection from '@/features/home/TrustSection'
import ProjectsShowcase from '@/features/home/ProjectsShowcase'
import NewsSection from '@/features/home/NewsSection'
import NextSection from '@/components/layout/NextSection'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>{COMPANY.name} — строительная компания</title>
        <meta name="description" content="BAITECH — жилые комплексы, клубные дома и виллы в Бишкеке и на Иссык-Куле. Сейсмостойкие дома, рассрочка, сервис после сдачи." />
      </Helmet>
      <HeroSection />
      <IntroSection />
      <ProjectsCountSection />
      <ProjectsShowcase />
      <PromiseSection />
      <CareSection />
      <ComfortSection />
      <TrustSection />
      <NewsSection />
      <NextSection to="/projects" title="Создаём уникальные проекты" />
    </>
  )
}
