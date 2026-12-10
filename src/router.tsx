import { createBrowserRouter, createMemoryRouter } from 'react-router-dom'
import { Layout } from './components/Layout'
import { FavoritesPage } from './pages/FavoritesPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SearchPage } from './pages/SearchPage'
import { ShowDetailPage } from './pages/ShowDetailPage'

const routes = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'busca', element: <SearchPage /> },
      { path: 'serie/:id', element: <ShowDetailPage /> },
      { path: 'favoritos', element: <FavoritesPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

/** Router de dados do navegador (necessário para <ScrollRestoration />). */
export const browserRouter = createBrowserRouter(routes)

/** Router de memória usado nos testes. */
export function createTestRouter(initialEntries: string[] = ['/']) {
  return createMemoryRouter(routes, { initialEntries })
}
