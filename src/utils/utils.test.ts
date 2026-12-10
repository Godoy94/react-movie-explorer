import { describe, expect, it } from 'vitest'
import { makeShow, showsPage0, showsPage1 } from '../test/mocks/data'
import { formatDate, formatRating, getYear, translateGenre, translateStatus } from './format'
import {
  filterByGenre,
  groupEpisodesBySeason,
  listGenres,
  sortShows,
  uniqueById,
} from './shows'
import { stripHtml, truncate } from './text'

describe('stripHtml', () => {
  it('remove tags e decodifica entidades', () => {
    expect(stripHtml('<p><b>Under</b> the Dome &amp; friends&nbsp;&#39;s</p>')).toBe("Under the Dome & friends 's")
  })

  it('retorna string vazia para valores nulos', () => {
    expect(stripHtml(null)).toBe('')
    expect(stripHtml(undefined)).toBe('')
  })
})

describe('truncate', () => {
  it('não altera textos curtos', () => {
    expect(truncate('curto', 10)).toBe('curto')
  })

  it('corta em limite de palavra e adiciona reticências', () => {
    expect(truncate('uma frase bem grande para cortar', 15)).toBe('uma frase bem…')
  })
})

describe('format', () => {
  it('formata datas e anos', () => {
    expect(formatDate('2013-06-24')).toBe('24/06/2013')
    expect(formatDate(null)).toBe('—')
    expect(getYear('2013-06-24')).toBe('2013')
  })

  it('formata notas com vírgula', () => {
    expect(formatRating(8.456)).toBe('8,5')
    expect(formatRating(null)).toBe('—')
  })

  it('traduz gêneros e status', () => {
    expect(translateGenre('Science-Fiction')).toBe('Ficção científica')
    expect(translateGenre('Desconhecido')).toBe('Desconhecido')
    expect(translateStatus('Running')).toBe('Em exibição')
  })
})

describe('shows utils', () => {
  const all = [...showsPage0, ...showsPage1]

  it('remove duplicatas por id', () => {
    expect(uniqueById([...all, ...showsPage0]).map((s) => s.id)).toEqual([1, 2, 3, 4, 5])
  })

  it('filtra por gênero', () => {
    expect(filterByGenre(all, 'Comedy').map((s) => s.name)).toEqual(['Laugh Track', 'Zombie High'])
    expect(filterByGenre(all, null)).toHaveLength(5)
  })

  it('ordena por popularidade, nota, nome e data', () => {
    expect(sortShows(all, 'popularity').map((s) => s.id)).toEqual([5, 1, 3, 2, 4])
    expect(sortShows(all, 'rating').map((s) => s.id)).toEqual([3, 1, 5, 4, 2])
    expect(sortShows(all, 'name').map((s) => s.name)).toEqual([
      'Ancient Roads',
      'Crime Alley',
      'Galactic Quest',
      'Laugh Track',
      'Zombie High',
    ])
    expect(sortShows(all, 'newest').map((s) => s.id)).toEqual([5, 2, 1, 3, 4])
    expect(sortShows(all, 'oldest').map((s) => s.id)).toEqual([4, 3, 1, 2, 5])
  })

  it('coloca séries sem nota ou data no fim', () => {
    const noRating = makeShow({ id: 9, name: 'Sem nota', rating: { average: null }, premiered: null })
    expect(sortShows([noRating, ...all], 'rating').at(-1)?.id).toBe(9)
    expect(sortShows([noRating, ...all], 'oldest').at(-1)?.id).toBe(9)
  })

  it('não modifica o array original ao ordenar', () => {
    const copy = [...all]
    sortShows(all, 'name')
    expect(all).toEqual(copy)
  })

  it('lista gêneros por frequência', () => {
    expect(listGenres(all)[0]).toBe('Drama')
  })

  it('agrupa episódios por temporada', () => {
    const groups = groupEpisodesBySeason(
      [
        { id: 3, name: 'c', season: 2, number: 1, airdate: '', runtime: null, rating: { average: null }, image: null, summary: null },
        { id: 2, name: 'b', season: 1, number: 2, airdate: '', runtime: null, rating: { average: null }, image: null, summary: null },
        { id: 1, name: 'a', season: 1, number: 1, airdate: '', runtime: null, rating: { average: null }, image: null, summary: null },
      ],
      [{ id: 10, number: 1, name: '', episodeOrder: 2, premiereDate: '2010-01-01', endDate: null, image: null }],
    )
    expect(groups.map((g) => g.season)).toEqual([1, 2])
    expect(groups[0].episodes.map((e) => e.name)).toEqual(['a', 'b'])
    expect(groups[0].info?.premiereDate).toBe('2010-01-01')
    expect(groups[1].info).toBeUndefined()
  })
})
