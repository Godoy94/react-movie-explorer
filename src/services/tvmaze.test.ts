import { describe, expect, it } from 'vitest'
import { mockTvMazeFetch } from '../test/mocks/fetch'
import { ApiError, getShowDetail, getShowsPage, searchShows } from './tvmaze'

describe('tvmaze service', () => {
  it('busca páginas do catálogo', async () => {
    const fetchMock = mockTvMazeFetch()
    const shows = await getShowsPage(0)
    expect(shows).toHaveLength(3)
    expect(fetchMock).toHaveBeenCalledWith('https://api.tvmaze.com/shows?page=0', expect.anything())
  })

  it('retorna lista vazia quando a página não existe (404)', async () => {
    mockTvMazeFetch()
    await expect(getShowsPage(99)).resolves.toEqual([])
  })

  it('lança ApiError em erro do servidor', async () => {
    mockTvMazeFetch({ failShows: true })
    await expect(getShowsPage(0)).rejects.toBeInstanceOf(ApiError)
  })

  it('codifica a busca e ignora termos vazios', async () => {
    const fetchMock = mockTvMazeFetch()
    const results = await searchShows('  crime ')
    expect(results.map((r) => r.show.name)).toEqual(['Crime Alley'])
    expect(fetchMock).toHaveBeenCalledWith('https://api.tvmaze.com/search/shows?q=crime', expect.anything())
    await expect(searchShows('   ')).resolves.toEqual([])
  })

  it('busca detalhes com embeds e sinaliza 404', async () => {
    const fetchMock = mockTvMazeFetch()
    const detail = await getShowDetail(1)
    expect(detail._embedded?.episodes).toHaveLength(3)
    expect(String(fetchMock.mock.calls[0][0])).toContain('embed[]=cast')
    await expect(getShowDetail(999)).rejects.toMatchObject({ status: 404 })
  })

  it('converte falha de rede em ApiError amigável', async () => {
    const { vi } = await import('vitest')
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
    await expect(getShowsPage(0)).rejects.toMatchObject({ status: 0 })
  })
})
