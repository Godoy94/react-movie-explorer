import { Link } from 'react-router-dom'
import type { Show } from '../types/tvmaze'
import { formatRating, getYear, translateGenre } from '../utils/format'
import { FavoriteButton } from './FavoriteButton'

type CardShow = Pick<Show, 'id' | 'name' | 'image' | 'genres' | 'rating' | 'premiered'> & Partial<Show>

export function ShowCard({ show }: { show: CardShow }) {
  const poster = show.image?.medium ?? show.image?.original
  return (
    <article className="card" data-testid="show-card">
      <Link to={`/serie/${show.id}`} className="card__link" aria-label={`Ver detalhes de ${show.name}`}>
        <div className="poster">
          {poster ? (
            <img src={poster} alt={`Pôster de ${show.name}`} loading="lazy" decoding="async" />
          ) : (
            <div className="poster__placeholder" aria-hidden="true">
              {show.name}
            </div>
          )}
          <span className="poster__rating" title="Nota média">
            <span className="star" aria-hidden="true">
              ★
            </span>
            <span>
              <span className="sr-only">Nota: </span>
              {formatRating(show.rating.average)}
            </span>
          </span>
        </div>
        <div className="card__body">
          <h3 className="card__title">{show.name}</h3>
          <div className="card__meta">
            <span>{getYear(show.premiered)}</span>
            {show.genres.length > 0 && (
              <>
                <span aria-hidden="true">•</span>
                <span>{show.genres.slice(0, 2).map(translateGenre).join(', ')}</span>
              </>
            )}
          </div>
        </div>
      </Link>
      <FavoriteButton show={show as Show} />
    </article>
  )
}
