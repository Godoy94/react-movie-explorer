import type { Episode, Season, Show } from '../types/tvmaze'

export type SortOption = 'popularity' | 'rating' | 'name' | 'newest' | 'oldest'

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popularity', label: 'Popularidade' },
  { value: 'rating', label: 'Melhor avaliação' },
  { value: 'name', label: 'Nome (A-Z)' },
  { value: 'newest', label: 'Mais recentes' },
  { value: 'oldest', label: 'Mais antigas' },
]

/** Remove duplicatas por id, preservando a ordem da primeira ocorrência. */
export function uniqueById<T extends { id: number }>(items: T[]): T[] {
  const seen = new Set<number>()
  return items.filter((item) => {
    if (seen.has(item.id)) return false
    seen.add(item.id)
    return true
  })
}

export function filterByGenre<T extends Pick<Show, 'genres'>>(shows: T[], genre: string | null): T[] {
  if (!genre) return shows
  return shows.filter((show) => show.genres.includes(genre))
}

export function sortShows<T extends Pick<Show, 'name' | 'weight' | 'rating' | 'premiered'>>(
  shows: T[],
  sort: SortOption,
): T[] {
  const copy = [...shows]
  const time = (date: string | null) => (date ? Date.parse(date) : NaN)
  switch (sort) {
    case 'rating':
      return copy.sort((a, b) => (b.rating.average ?? -1) - (a.rating.average ?? -1) || b.weight - a.weight)
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' }))
    case 'newest':
      return copy.sort((a, b) => (time(b.premiered) || -Infinity) - (time(a.premiered) || -Infinity) || 0)
    case 'oldest':
      return copy.sort((a, b) => (time(a.premiered) || Infinity) - (time(b.premiered) || Infinity) || 0)
    case 'popularity':
    default:
      return copy.sort((a, b) => b.weight - a.weight)
  }
}

/** Conta quantas séries existem por gênero. */
export function countGenres(shows: Pick<Show, 'genres'>[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const show of shows) {
    for (const genre of show.genres) {
      counts.set(genre, (counts.get(genre) ?? 0) + 1)
    }
  }
  return counts
}

/** Lista de gêneros ordenada pela quantidade de séries (e alfabeticamente em caso de empate). */
export function listGenres(shows: Pick<Show, 'genres'>[]): string[] {
  return [...countGenres(shows).entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([genre]) => genre)
}

export interface SeasonGroup {
  season: number
  info?: Season
  episodes: Episode[]
}

/** Agrupa episódios por temporada, anexando os metadados da temporada quando disponíveis. */
export function groupEpisodesBySeason(episodes: Episode[], seasons: Season[] = []): SeasonGroup[] {
  const map = new Map<number, Episode[]>()
  for (const episode of episodes) {
    const list = map.get(episode.season) ?? []
    list.push(episode)
    map.set(episode.season, list)
  }
  return [...map.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([season, eps]) => ({
      season,
      info: seasons.find((s) => s.number === season),
      episodes: [...eps].sort((a, b) => (a.number ?? 0) - (b.number ?? 0)),
    }))
}
