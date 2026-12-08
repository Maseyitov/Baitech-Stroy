import { createBrowserRouter, Navigate, type RouteObject } from 'react-router-dom'
import { CATALOG_PATH } from '@/constants'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home/Home'
import NotFound from '@/pages/NotFound/NotFound'

/**
 * Страницы грузятся по требованию: в первый заход попадает только главная.
 * React Router дожидается загрузки кода и лишь потом переключает страницу — без «мигания» заглушек.
 */
const page = (load: () => Promise<{ default: React.ComponentType }>): Pick<RouteObject, 'lazy'> => ({
  lazy: () => load().then((m) => ({ Component: m.default })),
})

const podbor = CATALOG_PATH.slice(1)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    // Пока при первом заходе грузится код ленивой страницы — пустой экран без предупреждений в консоли
    hydrateFallbackElement: <div className="min-h-screen" />,
    children: [
      { index: true, element: <Home /> },
      // pinHeader — шапка не прячется: под ней липкое подменю разделов
      { path: 'metod', ...page(() => import('@/pages/Method/Method')), handle: { pinHeader: true } },
      { path: 'about', ...page(() => import('@/pages/About/About')) },
      { path: 'services', ...page(() => import('@/pages/Services/Services')) },

      { path: 'projects', ...page(() => import('@/pages/Projects/Projects')) },
      { path: 'projects/:slug', ...page(() => import('@/pages/Project/Project')), handle: { pinHeader: true } },

      // handle.hideFooter — Layout не рисует футер (страница с фильтрами, как приложение)
      { path: podbor, ...page(() => import('@/pages/Catalog/Catalog')), handle: { hideFooter: true } },
      { path: `${podbor}/favorite`, ...page(() => import('@/pages/Favorites/Favorites')) },
      { path: `${podbor}/compare`, ...page(() => import('@/pages/Compare/Compare')) },
      { path: `${podbor}/:id`, ...page(() => import('@/pages/Property/Property')), handle: { hideHeader: true, footerMobileOnly: true } },

      { path: 'collection', ...page(() => import('@/pages/Collection/Collection')) },
      { path: 'collection/:type', ...page(() => import('@/pages/Collection/CollectionType')) },
      { path: 'commercial', ...page(() => import('@/pages/Commercial/Commercial')) },
      { path: 'seismo', ...page(() => import('@/pages/Seismo/Seismo')) },

      { path: 'realizatsiya', ...page(() => import('@/pages/Realization/Realization')) },
      { path: 'service', ...page(() => import('@/pages/Service/Service')) },
      { path: 'careers', ...page(() => import('@/pages/Careers/Careers')) },
      { path: 'news', ...page(() => import('@/pages/News/News')) },
      { path: 'news/:slug', ...page(() => import('@/pages/News/NewsArticle')) },
      { path: 'brokers', ...page(() => import('@/pages/Brokers/Brokers')) },
      { path: 'contacts', ...page(() => import('@/pages/Contacts/Contacts')) },
      // Старый адрес
      { path: 'contact', element: <Navigate to="/contacts" replace /> },
      { path: 'credits', ...page(() => import('@/pages/Credits/Credits')) },
      { path: '*', element: <NotFound /> },
    ],
  },
])
