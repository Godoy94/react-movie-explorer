import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render } from '@testing-library/react'
import App from '../App'
import { createTestRouter } from '../router'
import { FavoritesProvider } from '../hooks/FavoritesContext'

export function renderApp(route = '/') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  })
  return render(
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <App router={createTestRouter([route])} />
      </FavoritesProvider>
    </QueryClientProvider>,
  )
}
