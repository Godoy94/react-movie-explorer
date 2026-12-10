import { Link } from 'react-router-dom'
import type { Show } from '../types/tvmaze'
import { formatRating, getYear, translateGenre, translateStatus } from '../utils/format'
import { stripHtml, truncate } from '../utils/text'
import { FavoriteButton } from './FavoriteButton'

export function Hero({ show }: { show: Show }) {
  const backdrop = show.image?.original ?? show.image?.medium
  return (
    <section className="hero" aria-labelledby="hero-title">
      {backdrop && <div className="hero__bg" style={{ backgroundImage: `url(${backdrop})` }} aria-hidden="true" />}
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__content">
        {show.image?.medium && <img className="hero__poster" src={show.image.medium} alt={`Pôster de ${show.name}`} />}
        <div>
          <span className="hero__eyebrow">🔥 Em destaque</span>
          <h1 id="hero-title" className="hero__title">
            {show.name}
          </h1>
          <div className="hero__meta">
            <span className="rating">
              <span className="star" aria-hidden="true">
                ★
              </span>
              {formatRating(show.rating.average)}
            </span>
            <span>{getYear(show.premiered)}</span>
            <span>{translateStatus(show.status)}</span>
            <div className="badges">
              {show.genres.map((genre) => (
                <span className="badge" key={genre}>
                  {translateGenre(genre)}
                </span>
              ))}
            </div>
          </div>
          <p className="hero__summary">{truncate(stripHtml(show.summary), 260)}</p>
          <div className="hero__actions">
            <Link to={`/serie/${show.id}`} className="button">
              Ver detalhes
            </Link>
            <FavoriteButton show={show} variant="inline" />
          </div>
        </div>
      </div>
    </section>
  )
}
