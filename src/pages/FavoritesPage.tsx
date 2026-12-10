import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { GenreFilter, SortSelect } from '../components/Filters'
import { ShowGrid, StateMessage } from '../components/ShowGrid'
import { useFavorites } from '../hooks/useFavorites'
import { filterByGenre, listGenres, sortShows, type SortOption } from '../utils/shows'

export function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorites()
  const [params, setParams] = useSearchParams()
  const genre = params.get('genero')
  const sort = (params.get('ordem') as SortOption | null) ?? 'popularity'

  const genres = useMemo(() => listGenres(favorites), [favorites])
  const visible = useMemo(() => {
    const filtered = filterByGenre(favorites, genre)
    return sort === 'popularity' ? filtered : sortShows(filtered, sort)
  }, [favorites, genre, sort])

  function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <div className="container">
      <div className="section-header">
        <div>
          <h1 className="section-title">Meus favoritos</h1>
          <p className="section-subtitle">
            {favorites.length} {favorites.length === 1 ? 'série salva' : 'séries salvas'} neste navegador
          </p>
        </div>
        {favorites.length > 0 && (
          <button
            type="button"
            className="button button--ghost button--small"
            onClick={() => {
              if (window.confirm('Remover todas as séries dos favoritos?')) clearFavorites()
            }}
          >
            Limpar favoritos
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <StateMessage
          icon="💜"
          title="Você ainda não tem favoritos"
          message="Toque no coração de uma série para salvá-la aqui. Os favoritos ficam guardados no seu navegador."
          action={
            <Link to="/" className="button">
              Explorar séries
            </Link>
          }
        />
      ) : (
        <>
          <div className="toolbar">
            <GenreFilter genres={genres} selected={genre} onChange={(g) => updateParam('genero', g)} />
            <div className="toolbar__row">
              <SortSelect value={sort} onChange={(s) => updateParam('ordem', s === 'popularity' ? null : s)} />
            </div>
          </div>
          {visible.length === 0 ? (
            <StateMessage icon="🎭" title="Nenhum favorito neste gênero" />
          ) : (
            <ShowGrid shows={visible} label="Séries favoritas" />
          )}
        </>
      )}
    </div>
  )
}
