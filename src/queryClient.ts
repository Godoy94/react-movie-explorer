import { QueryClient } from '@tanstack/react-query'
import { ApiError } from './services/tvmaze'

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: (failureCount, error) => {
          if (error instanceof ApiError && error.status === 404) return false
          return failureCount < 2
        },
        refetchOnWindowFocus: false,
      },
    },
  })
}
