import type { RouterProviderProps } from 'react-router-dom'
import { RouterProvider } from 'react-router-dom'
import { browserRouter } from './router'

/** Rotas da aplicação. Os providers (React Query, favoritos) ficam em main.tsx e nos testes. */
export default function App({ router = browserRouter }: { router?: RouterProviderProps['router'] }) {
  return <RouterProvider router={router} />
}
