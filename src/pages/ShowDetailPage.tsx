import { Link, useNavigate, useParams } from 'react-router-dom'
import { CastList } from '../components/CastList'
import { FavoriteButton } from '../components/FavoriteButton'
import { SeasonsEpisodes } from '../components/SeasonsEpisodes'
import { ErrorState, StateMessage } from '../components/ShowGrid'
import { useShowDetail } from '../hooks/queries'
import { ApiError } from '../services/tvmaze'
import {
  formatRating,
  getYear,
  translateGenre,
  translateStatus,
  translateType,
} from '../utils/format'
import { stripHtml } from '../utils/text'

function DetailSkeleton() {
  return (
    <div className="container" role="status" aria-label="Carregando detalhes">
      <div className="detail-hero">
        <div className="detail-hero__content">
          <div className="skeleton" style={{ aspectRatio: '2 / 3' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="skeleton skeleton--line" style={{ height: 40, width: '60%' }} />
            <div className="skeleton skeleton--line" style={{ width: '40%' }} />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line skeleton--short" />
          </div>
        </div>
      </div>
      <span className="sr-only">Carregando detalhes…</span>
    </div>
  )
}

export function ShowDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showId = Number(id)
  const validId = Number.isInteger(showId) && showId > 0
  const query = useShowDetail(validId ? showId : -1)

  if (!validId || (query.error instanceof ApiError && query.error.status === 404)) {
    return (
      <div className="container">
        <StateMessage
          icon="🔍"
          title="Série não encontrada"
          message="A série que você procura não existe ou foi removida."
          action={
            <Link to="/" className="button">
              Voltar ao início
            </Link>
          }
        />
      </div>
    )
  }

  if (query.isPending) return <DetailSkeleton />

  if (query.isError) {
    return (
      <div className="container">
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      </div>
    )
  }

  const show = query.data
  const episodes = show._embedded?.episodes ?? []
  const cast = show._embedded?.cast ?? []
  const seasons = show._embedded?.seasons ?? []
  const backdrop = show.image?.original ?? show.image?.medium
  const channel = show.network?.name ?? show.webChannel?.name ?? '—'
  const period = show.premiered
    ? `${getYear(show.premiered)}${show.ended ? ` – ${getYear(show.ended)}` : show.status === 'Running' ? ' – atual' : ''}`
    : '—'

  return (
    <div className="container">
      <button type="button" className="back-link" style={{ background: 'none', border: 0, cursor: 'pointer' }} onClick={() => navigate(-1)}>
        ← Voltar
      </button>

      <section className="detail-hero" aria-labelledby="detail-title">
        {backdrop && (
          <div className="detail-hero__bg" style={{ backgroundImage: `url(${backdrop})` }} aria-hidden="true" />
        )}
        <div className="detail-hero__content">
          {show.image ? (
            <img className="detail-hero__poster" src={show.image.medium} alt={`Pôster de ${show.name}`} />
          ) : (
            <div className="detail-hero__poster poster__placeholder">{show.name}</div>
          )}
          <div>
            <div className="badges">
              {show.genres.map((genre) => (
                <Link className="badge" key={genre} to={`/?genero=${encodeURIComponent(genre)}`}>
                  {translateGenre(genre)}
                </Link>
              ))}
            </div>
            <h1 id="detail-title" className="detail-hero__title">
              {show.name}
            </h1>
            <span className="rating" style={{ fontSize: '1.2rem' }}>
              <span className="star" aria-hidden="true">
                ★
              </span>
              {formatRating(show.rating.average)}
              <span className="section-subtitle" style={{ fontWeight: 500 }}>
                / 10
              </span>
            </span>

            <dl className="detail-meta">
              <div>
                <dt>Período</dt>
                <dd>{period}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{translateStatus(show.status)}</dd>
              </div>
              <div>
                <dt>Emissora</dt>
                <dd>{channel}</dd>
              </div>
              <div>
                <dt>Tipo</dt>
                <dd>{translateType(show.type)}</dd>
              </div>
              <div>
                <dt>Idioma</dt>
                <dd>{show.language ?? '—'}</dd>
              </div>
              <div>
                <dt>Temporadas</dt>
                <dd>
                  {seasons.length || '—'}
                  {episodes.length ? ` (${episodes.length} episódios)` : ''}
                </dd>
              </div>
            </dl>

            <h2 className="sr-only">Sinopse</h2>
            <p className="detail-summary">{stripHtml(show.summary) || 'Sinopse não disponível.'}</p>

            <div className="detail-actions">
              <FavoriteButton show={show} variant="inline" />
              {show.officialSite && (
                <a className="button button--ghost" href={show.officialSite} target="_blank" rel="noreferrer">
                  Site oficial ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="detail-section" aria-labelledby="seasons-title">
        <h2 id="seasons-title">Temporadas e episódios</h2>
        <SeasonsEpisodes episodes={episodes} seasons={seasons} />
      </section>

      <section className="detail-section" aria-labelledby="cast-title">
        <h2 id="cast-title">Elenco</h2>
        <CastList cast={cast} />
      </section>
    </div>
  )
}
