import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { GenreFilter, SortSelect } from '../components/Filters'
import { ErrorState, ShowGrid, ShowGridSkeleton, StateMessage } from '../components/ShowGrid'
import { useShowSearch } from '../hooks/queries'
import { filterByGenre, listGenres, sortShows, type SortOption } from '../utils/shows'

export function SearchPage() {
  const [params] = useSearchParams()
  const query = (params.get('q') ?? '').trim()
  const [genre, setGenre] = useState<string | null>(null)
  const [sort, setSort] = useState<SortOption>('popularity')

  const search = useShowSearch(query)

  const shows = useMemo(() => {
    const results = (search.data ?? []).map((result) => result.show)
    const filtered = filterByGenre(results, genre)
    // A API já retorna por relevância; "popularidade" preserva essa ordem.
    return sort === 'popularity' ? filtered : sortShows(filtered, sort)
  }, [search.data, genre, sort])

  const genres = useMemo(() => listGenres((search.data ?? []).map((r) => r.show)), [search.data])

  if (!query) {
    return (
      <div className="container">
        <StateMessage
          icon="🔍"
          title="Digite algo para buscar"
          message="Use a barra de busca no topo para encontrar séries e filmes de TV."
          action={
            <Link to="/" className="button">
              Ver catálogo
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <h1 className="section-title">Resultados para “{query}”</h1>
          {!search.isPending && !search.isError && (
            <p className="section-subtitle">
              {shows.length} {shows.length === 1 ? 'resultado' : 'resultados'}
            </p>
          )}
        </div>
      </div>

      {search.isPending && <ShowGridSkeleton count={8} />}

      {search.isError && <ErrorState error={search.error} onRetry={() => void search.refetch()} />}

      {search.isSuccess && search.data.length === 0 && (
        <StateMessage
          icon="🕵️"
          title="Nenhum resultado encontrado"
          message="Confira a ortografia ou tente outro título."
          action={
            <Link to="/" className="button button--ghost">
              Voltar ao início
            </Link>
          }
        />
      )}

      {search.isSuccess && search.data.length > 0 && (
        <>
          <div className="toolbar">
            <GenreFilter genres={genres} selected={genre} onChange={setGenre} />
            <div className="toolbar__row">
              <SortSelect value={sort} onChange={setSort} />
            </div>
          </div>
          {shows.length === 0 ? (
            <StateMessage icon="🎭" title="Nenhum resultado neste gênero" />
          ) : (
            <ShowGrid shows={shows} label={`Resultados da busca por ${query}`} />
          )}
        </>
      )}
    </div>
  )
}
