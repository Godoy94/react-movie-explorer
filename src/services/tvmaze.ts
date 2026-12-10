import type { SearchResult, Show, ShowDetail } from '../types/tvmaze'

export const TVMAZE_BASE_URL = 'https://api.tvmaze.com'

export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${TVMAZE_BASE_URL}${path}`, { signal })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new ApiError('Não foi possível conectar ao TVMaze. Verifique sua conexão.', 0)
  }

  if (response.status === 404) {
    throw new ApiError('Conteúdo não encontrado.', 404)
  }
  if (response.status === 429) {
    throw new ApiError('Muitas requisições. Aguarde alguns segundos e tente novamente.', 429)
  }
  if (!response.ok) {
    throw new ApiError(`Erro ao buscar dados (HTTP ${response.status}).`, response.status)
  }
  return (await response.json()) as T
}

/** Lista paginada de séries (cerca de 240 itens por página). Retorna [] quando não há mais páginas. */
export async function getShowsPage(page: number, signal?: AbortSignal): Promise<Show[]> {
  try {
    return await request<Show[]>(`/shows?page=${page}`, signal)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return []
    throw error
  }
}

export async function searchShows(query: string, signal?: AbortSignal): Promise<SearchResult[]> {
  const trimmed = query.trim()
  if (!trimmed) return []
  return request<SearchResult[]>(`/search/shows?q=${encodeURIComponent(trimmed)}`, signal)
}

/** Detalhes da série com episódios, elenco e temporadas embutidos em uma única requisição. */
export async function getShowDetail(id: number, signal?: AbortSignal): Promise<ShowDetail> {
  return request<ShowDetail>(`/shows/${id}?embed[]=episodes&embed[]=cast&embed[]=seasons`, signal)
}
