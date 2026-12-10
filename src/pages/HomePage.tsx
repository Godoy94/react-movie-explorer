import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { GenreFilter, SortSelect } from '../components/Filters'
import { Hero } from '../components/Hero'
import { ErrorState, ShowGrid, ShowGridSkeleton, StateMessage } from '../components/ShowGrid'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'
import { useShowsInfinite } from '../hooks/queries'
import type { Show } from '../types/tvmaze'
import { filterByGenre, listGenres, sortShows, uniqueById, type SortOption } from '../utils/shows'

const SORT_VALUES: SortOption[] = ['popularity', 'rating', 'name', 'newest', 'oldest']

function isSortOption(value: string | null): value is SortOption {
  return value !== null && SORT_VALUES.includes(value as SortOption)
}

export function HomePage() {
  const [params, setParams] = useSearchParams()
  const genre = params.get('genero')
  const sortParam = params.get('ordem')
  const sort: SortOption = isSortOption(sortParam) ? sortParam : 'popularity'

  const query = useShowsInfinite()

  const allShows = useMemo<Show[]>(
    () => uniqueById(query.data?.pages.flat() ?? []),
    [query.data],
  )

  const genres = useMemo(() => listGenres(allShows), [allShows])

  const featured = useMemo(() => {
    // Destaque: série mais popular (weight) que tenha pôster e boa avaliação.
    const candidates = allShows.filter((show) => show.image && (show.rating.average ?? 0) >= 7)
    return sortShows(candidates.length > 0 ? candidates : allShows, 'popularity')[0]
  }, [allShows])

  const visibleShows = useMemo(
    () => sortShows(filterByGenre(allShows, genre), sort),
    [allShows, genre, sort],
  )

  const canLoadMore = Boolean(query.hasNextPage) && !query.isFetchingNextPage
  const sentinelRef = useInfiniteScroll<HTMLDivElement>({
    enabled: canLoadMore,
    onIntersect: () => {
      void query.fetchNextPage()
    },
  })

  function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  if (query.isPending) {
    return (
      <div className="container">
        <div className="skeleton" style={{ height: 380, borderRadius: 24, marginBottom: '2rem' }} aria-hidden="true" />
        <ShowGridSkeleton />
      </div>
    )
  }

  if (query.isError && allShows.length === 0) {
    return (
      <div className="container">
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      </div>
    )
  }

  return (
    <div className="container">
      {featured && <Hero show={featured} />}

      <div className="section-header">
        <div>
          <h2 className="section-title">Explorar séries</h2>
          <p className="section-subtitle">
            {visibleShows.length} {visibleShows.length === 1 ? 'série encontrada' : 'séries encontradas'}
            {genre ? ` no gênero ${genre}` : ''} · {allShows.length} carregadas
          </p>
        </div>
      </div>

      <div className="toolbar">
        <GenreFilter genres={genres} selected={genre} onChange={(g) => updateParam('genero', g)} />
        <div className="toolbar__row">
          <SortSelect value={sort} onChange={(s) => updateParam('ordem', s === 'popularity' ? null : s)} />
        </div>
      </div>

      {visibleShows.length === 0 ? (
        <StateMessage
          icon="🎭"
          title="Nenhuma série neste gênero"
          message="Tente outro gênero ou carregue mais séries do catálogo."
        />
      ) : (
        <ShowGrid shows={visibleShows} />
      )}

      <div ref={sentinelRef} className="sentinel" aria-hidden="true" />

      {query.isFetchingNextPage && (
        <div style={{ marginTop: '1.25rem' }}>
          <ShowGridSkeleton count={6} />
        </div>
      )}

      {query.isFetchNextPageError && (
        <div style={{ marginTop: '1.25rem' }}>
          <ErrorState error={query.error} onRetry={() => void query.fetchNextPage()} />
        </div>
      )}

      <div className="load-more">
        {query.hasNextPage ? (
          <button
            type="button"
            className="button button--ghost"
            onClick={() => void query.fetchNextPage()}
            disabled={query.isFetchingNextPage}
          >
            {query.isFetchingNextPage ? 'Carregando…' : 'Carregar mais'}
          </button>
        ) : (
          allShows.length > 0 && <p className="section-subtitle">Você chegou ao fim do catálogo.</p>
        )}
      </div>
    </div>
  )
}
