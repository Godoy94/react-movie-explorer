import type { Show, ShowDetail } from '../../types/tvmaze'

export function makeShow(overrides: Partial<Show> & { id: number; name: string }): Show {
  return {
    url: `https://www.tvmaze.com/shows/${overrides.id}`,
    type: 'Scripted',
    language: 'English',
    genres: ['Drama'],
    status: 'Ended',
    runtime: 60,
    averageRuntime: 60,
    premiered: '2015-01-01',
    ended: '2018-01-01',
    officialSite: null,
    rating: { average: 7.5 },
    weight: 50,
    network: { id: 1, name: 'HBO', country: { name: 'United States', code: 'US' } },
    webChannel: null,
    image: { medium: `https://img.test/${overrides.id}.jpg`, original: `https://img.test/${overrides.id}-o.jpg` },
    summary: '<p>Uma <b>sinopse</b> de teste.</p>',
    ...overrides,
  }
}

export const showsPage0: Show[] = [
  makeShow({ id: 1, name: 'Galactic Quest', genres: ['Science-Fiction', 'Drama'], weight: 90, rating: { average: 8.1 }, premiered: '2010-05-01' }),
  makeShow({ id: 2, name: 'Laugh Track', genres: ['Comedy'], weight: 70, rating: { average: 6.9 }, premiered: '2018-03-12' }),
  makeShow({ id: 3, name: 'Crime Alley', genres: ['Crime', 'Drama'], weight: 80, rating: { average: 9.2 }, premiered: '2005-09-20' }),
]

export const showsPage1: Show[] = [
  makeShow({ id: 4, name: 'Ancient Roads', genres: ['Drama', 'History'], weight: 60, rating: { average: 7.0 }, premiered: '1999-01-10' }),
  makeShow({ id: 5, name: 'Zombie High', genres: ['Horror', 'Comedy'], weight: 95, rating: { average: 7.8 }, premiered: '2020-10-31' }),
]

export const showDetail: ShowDetail = {
  ...showsPage0[0],
  _embedded: {
    seasons: [
      { id: 11, number: 1, name: '', episodeOrder: 2, premiereDate: '2010-05-01', endDate: '2010-05-08', image: null },
      { id: 12, number: 2, name: '', episodeOrder: 1, premiereDate: '2011-05-01', endDate: null, image: null },
    ],
    episodes: [
      { id: 101, name: 'Piloto', season: 1, number: 1, airdate: '2010-05-01', runtime: 60, rating: { average: 8 }, image: null, summary: '<p>Começo.</p>' },
      { id: 102, name: 'Segundo episódio', season: 1, number: 2, airdate: '2010-05-08', runtime: 58, rating: { average: 8.2 }, image: null, summary: null },
      { id: 103, name: 'Nova temporada', season: 2, number: 1, airdate: '2011-05-01', runtime: 60, rating: { average: null }, image: null, summary: null },
    ],
    cast: [
      {
        person: { id: 201, name: 'Ana Atriz', image: { medium: 'https://img.test/ana.jpg', original: 'https://img.test/ana.jpg' } },
        character: { id: 301, name: 'Capitã Nova', image: null },
      },
      {
        person: { id: 202, name: 'Bruno Ator', image: null },
        character: { id: 302, name: 'Robô Rex', image: null },
      },
    ],
  },
}
