import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { getShowDetail, getShowsPage, searchShows } from '../services/tvmaze'

export const queryKeys = {
  shows: ['shows'] as const,
  search: (query: string) => ['search', query] as const,
  detail: (id: number) => ['show', id] as const,
}

const ONE_HOUR = 60 * 60 * 1000

/** Catálogo paginado de séries com rolagem infinita. */
export function useShowsInfinite() {
  return useInfiniteQuery({
    queryKey: queryKeys.shows,
    queryFn: ({ pageParam, signal }) => getShowsPage(pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, _allPages, lastPageParam) => (lastPage.length === 0 ? undefined : lastPageParam + 1),
    staleTime: ONE_HOUR,
  })
}

export function useShowSearch(query: string) {
  const normalized = query.trim()
  return useQuery({
    queryKey: queryKeys.search(normalized.toLowerCase()),
    queryFn: ({ signal }) => searchShows(normalized, signal),
    enabled: normalized.length > 0,
    staleTime: ONE_HOUR,
  })
}

export function useShowDetail(id: number) {
  return useQuery({
    queryKey: queryKeys.detail(id),
    queryFn: ({ signal }) => getShowDetail(id, signal),
    enabled: Number.isInteger(id) && id > 0,
    staleTime: ONE_HOUR,
  })
}
