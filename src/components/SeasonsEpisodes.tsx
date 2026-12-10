import { useMemo, useState } from 'react'
import type { Episode, Season } from '../types/tvmaze'
import { formatDate, formatRating } from '../utils/format'
import { stripHtml } from '../utils/text'
import { groupEpisodesBySeason } from '../utils/shows'

interface Props {
  episodes: Episode[]
  seasons: Season[]
}

export function SeasonsEpisodes({ episodes, seasons }: Props) {
  const groups = useMemo(() => groupEpisodesBySeason(episodes, seasons), [episodes, seasons])
  const [selected, setSelected] = useState<number | null>(null)

  if (groups.length === 0) {
    return <p className="section-subtitle">Nenhum episódio disponível.</p>
  }

  const current = groups.find((g) => g.season === selected) ?? groups[0]

  return (
    <div>
      <div className="season-tabs" role="tablist" aria-label="Temporadas">
        {groups.map((group) => {
          const active = group.season === current.season
          return (
            <button
              key={group.season}
              type="button"
              role="tab"
              id={`season-tab-${group.season}`}
              aria-selected={active}
              aria-controls="season-panel"
              className={`chip${active ? ' chip--active' : ''}`}
              onClick={() => setSelected(group.season)}
            >
              Temporada {group.season}
              <span aria-hidden="true"> · </span>
              <span className="sr-only">, </span>
              {group.episodes.length} ep.
            </button>
          )
        })}
      </div>

      <div role="tabpanel" id="season-panel" aria-labelledby={`season-tab-${current.season}`}>
        {current.info?.premiereDate && (
          <p className="section-subtitle" style={{ marginBottom: '0.9rem' }}>
            Estreia da temporada: {formatDate(current.info.premiereDate)}
            {current.info.endDate ? ` · Encerramento: ${formatDate(current.info.endDate)}` : ''}
          </p>
        )}
        <ul className="episodes">
          {current.episodes.map((episode) => {
            const thumb = episode.image?.medium
            const summary = stripHtml(episode.summary)
            return (
              <li className="episode" key={episode.id}>
                {thumb ? (
                  <img className="episode__thumb" src={thumb} alt="" loading="lazy" />
                ) : (
                  <div className="episode__thumb episode__thumb--empty" aria-hidden="true">
                    🎬
                  </div>
                )}
                <div className="episode__body">
                  <span className="episode__number">
                    T{episode.season} · E{episode.number ?? '—'}
                  </span>
                  <span className="episode__title">{episode.name}</span>
                  <span className="episode__meta">
                    {formatDate(episode.airdate)}
                    {episode.runtime ? ` · ${episode.runtime} min` : ''}
                    {episode.rating.average ? ` · ★ ${formatRating(episode.rating.average)}` : ''}
                  </span>
                  {summary && (
                    <span className="episode__meta" title={summary}>
                      {summary.length > 110 ? `${summary.slice(0, 110).trimEnd()}…` : summary}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
