import { createBrowserRouter, Navigate } from 'react-router-dom'
import { CATALOG_PATH } from '@/constants'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home/Home'
import About from '@/pages/About/About'
import Services from '@/pages/Services/Services'
import Projects from '@/pages/Projects/Projects'
import Project from '@/pages/Project/Project'
import Catalog from '@/pages/Catalog/Catalog'
import Property from '@/pages/Property/Property'
import Favorites from '@/pages/Favorites/Favorites'
import Compare from '@/pages/Compare/Compare'
import Method from '@/pages/Method/Method'
import Credits from '@/pages/Credits/Credits'
import Collection from '@/pages/Collection/Collection'
import CollectionType from '@/pages/Collection/CollectionType'
import Commercial from '@/pages/Commercial/Commercial'
import Seismo from '@/pages/Seismo/Seismo'
import Realization from '@/pages/Realization/Realization'
import Service from '@/pages/Service/Service'
import Careers from '@/pages/Careers/Careers'
import News from '@/pages/News/News'
import NewsArticle from '@/pages/News/NewsArticle'
import Brokers from '@/pages/Brokers/Brokers'
import Contacts from '@/pages/Contacts/Contacts'
import NotFound from '@/pages/NotFound/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      // pinHeader — шапка не прячется: под ней липкое подменю разделов
      { path: 'metod', element: <Method />, handle: { pinHeader: true } },
      { path: 'about', element: <About /> },
      { path: 'services', element: <Services /> },
      { path: 'projects', element: <Projects /> },
      { path: 'projects/:slug', element: <Project />, handle: { pinHeader: true } },
      { path: 'contacts', element: <Contacts /> },
      // Старый адрес
      { path: 'contact', element: <Navigate to="/contacts" replace /> },
      { path: 'realizatsiya', element: <Realization /> },
      { path: 'service', element: <Service /> },
      { path: 'careers', element: <Careers /> },
      { path: 'news', element: <News /> },
      { path: 'news/:slug', element: <NewsArticle /> },
      { path: 'brokers', element: <Brokers /> },
      // handle.hideFooter — Layout не рисует футер (страница с фильтрами, как приложение)
      { path: CATALOG_PATH.slice(1), element: <Catalog />, handle: { hideFooter: true } },
      { path: `${CATALOG_PATH.slice(1)}/favorite`, element: <Favorites /> },
      { path: `${CATALOG_PATH.slice(1)}/compare`, element: <Compare /> },
      { path: `${CATALOG_PATH.slice(1)}/:id`, element: <Property /> },
      { path: 'collection', element: <Collection /> },
      { path: 'collection/:type', element: <CollectionType /> },
      { path: 'commercial', element: <Commercial /> },
      { path: 'seismo', element: <Seismo /> },
      { path: 'credits', element: <Credits /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
