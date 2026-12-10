import { vi } from 'vitest'
import { showDetail, showsPage0, showsPage1 } from './data'

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
}

/** Simula a API do TVMaze roteando pelo caminho da URL. */
export function mockTvMazeFetch(options: { failShows?: boolean } = {}) {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = new URL(typeof input === 'string' ? input : input.toString())
    const path = url.pathname

    if (path === '/shows') {
      if (options.failShows) return json({ message: 'erro' }, 500)
      const page = Number(url.searchParams.get('page') ?? '0')
      if (page === 0) return json(showsPage0)
      if (page === 1) return json(showsPage1)
      return json({ name: 'Not Found' }, 404)
    }

    if (path === '/search/shows') {
      const q = (url.searchParams.get('q') ?? '').toLowerCase()
      const results = [...showsPage0, ...showsPage1]
        .filter((show) => show.name.toLowerCase().includes(q))
        .map((show, index) => ({ score: 1 - index / 10, show }))
      return json(results)
    }

    const detailMatch = path.match(/^\/shows\/(\d+)$/)
    if (detailMatch) {
      return detailMatch[1] === '1' ? json(showDetail) : json({ name: 'Not Found' }, 404)
    }

    return json({ name: 'Not Found' }, 404)
  })

  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}
