export interface ImageSet {
  medium: string
  original: string
}

export interface Network {
  id: number
  name: string
  country: { name: string; code: string } | null
}

export interface Show {
  id: number
  url: string
  name: string
  type: string
  language: string | null
  genres: string[]
  status: string
  runtime: number | null
  averageRuntime: number | null
  premiered: string | null
  ended: string | null
  officialSite: string | null
  rating: { average: number | null }
  weight: number
  network: Network | null
  webChannel: Network | null
  image: ImageSet | null
  summary: string | null
}

export interface SearchResult {
  score: number
  show: Show
}

export interface Episode {
  id: number
  name: string
  season: number
  number: number | null
  airdate: string
  runtime: number | null
  rating: { average: number | null }
  image: ImageSet | null
  summary: string | null
}

export interface Season {
  id: number
  number: number
  name: string
  episodeOrder: number | null
  premiereDate: string | null
  endDate: string | null
  image: ImageSet | null
}

export interface CastMember {
  person: { id: number; name: string; image: ImageSet | null }
  character: { id: number; name: string; image: ImageSet | null }
}

export interface ShowDetail extends Show {
  _embedded?: {
    episodes?: Episode[]
    cast?: CastMember[]
    seasons?: Season[]
  }
}
