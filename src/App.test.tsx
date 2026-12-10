import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { FAVORITES_STORAGE_KEY } from './hooks/useFavorites'
import { renderApp } from './test/renderApp'
import { mockTvMazeFetch } from './test/mocks/fetch'

beforeEach(() => {
  mockTvMazeFetch()
})

describe('Página inicial', () => {
  it('mostra o destaque e a grade de séries', async () => {
    renderApp('/')
    expect(screen.getByRole('status', { name: 'Carregando séries' })).toBeInTheDocument()

    expect(await screen.findByText(/Em destaque/)).toBeInTheDocument()
    const cards = await screen.findAllByTestId('show-card')
    expect(cards).toHaveLength(3)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Galactic Quest')
  })

  it('filtra por gênero usando os chips', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('show-card')

    await user.click(screen.getByRole('button', { name: 'Comédia' }))
    const grid = screen.getByRole('list', { name: 'Lista de séries' })
    expect(within(grid).getAllByTestId('show-card')).toHaveLength(1)
    expect(within(grid).getByText('Laugh Track')).toBeInTheDocument()
  })

  it('ordena por melhor avaliação', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('show-card')

    await user.selectOptions(screen.getByLabelText('Ordenar por'), 'rating')
    const grid = screen.getByRole('list', { name: 'Lista de séries' })
    const titles = within(grid)
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent)
    expect(titles).toEqual(['Crime Alley', 'Galactic Quest', 'Laugh Track'])
  })

  it('carrega a próxima página ao clicar em "Carregar mais"', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('show-card')

    await user.click(screen.getByRole('button', { name: 'Carregar mais' }))
    await waitFor(() => expect(screen.getAllByTestId('show-card')).toHaveLength(5))
    await user.click(screen.getByRole('button', { name: 'Carregar mais' }))
    expect(await screen.findByText('Você chegou ao fim do catálogo.')).toBeInTheDocument()
  })

  it('mostra erro com botão de tentar novamente', async () => {
    mockTvMazeFetch({ failShows: true })
    const user = userEvent.setup()
    renderApp('/')

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Não foi possível carregar')

    mockTvMazeFetch()
    await user.click(screen.getByRole('button', { name: 'Tentar novamente' }))
    expect(await screen.findAllByTestId('show-card')).toHaveLength(3)
  })
})

describe('Favoritos', () => {
  it('adiciona e remove favoritos persistindo no localStorage', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('show-card')

    await user.click(screen.getByRole('button', { name: 'Adicionar Laugh Track aos favoritos' }))
    expect(screen.getByRole('button', { name: 'Remover Laugh Track dos favoritos' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(JSON.parse(window.localStorage.getItem(FAVORITES_STORAGE_KEY) ?? '[]')).toHaveLength(1)

    await user.click(screen.getByRole('link', { name: /^Favoritos/ }))
    expect(screen.getByRole('heading', { name: 'Meus favoritos' })).toBeInTheDocument()
    expect(screen.getAllByTestId('show-card')).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Remover Laugh Track dos favoritos' }))
    expect(screen.getByText('Você ainda não tem favoritos')).toBeInTheDocument()
  })

  it('carrega favoritos salvos anteriormente', () => {
    window.localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify([
        { id: 3, name: 'Crime Alley', image: null, genres: ['Crime'], rating: { average: 9.2 }, premiered: '2005-09-20', status: 'Ended', weight: 80 },
      ]),
    )
    renderApp('/favoritos')
    expect(screen.getByRole('heading', { name: 'Crime Alley' })).toBeInTheDocument()
    expect(screen.getByText('1 série salva neste navegador')).toBeInTheDocument()
  })
})

describe('Busca', () => {
  it('busca séries com debounce enquanto o usuário digita', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('show-card')

    await user.type(screen.getByRole('searchbox', { name: 'Buscar séries' }), 'crime')
    expect(await screen.findByRole('heading', { name: 'Resultados para “crime”' })).toBeInTheDocument()
    const grid = await screen.findByRole('list', { name: 'Resultados da busca por crime' })
    expect(within(grid).getAllByTestId('show-card')).toHaveLength(1)
  })

  it('mostra estado vazio quando não há resultados', async () => {
    renderApp('/busca?q=inexistente')
    expect(await screen.findByText('Nenhum resultado encontrado')).toBeInTheDocument()
  })
})

describe('Detalhes da série', () => {
  it('mostra sinopse, temporadas, episódios e elenco', async () => {
    const user = userEvent.setup()
    renderApp('/serie/1')

    expect(await screen.findByRole('heading', { level: 1, name: 'Galactic Quest' })).toBeInTheDocument()
    expect(screen.getByText('Uma sinopse de teste.')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: /Temporada 1/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Piloto')).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: /Temporada 2/ }))
    expect(screen.getByText('Nova temporada')).toBeInTheDocument()
    expect(screen.queryByText('Piloto')).not.toBeInTheDocument()

    expect(screen.getByText('Ana Atriz')).toBeInTheDocument()
    expect(screen.getByText('como Robô Rex')).toBeInTheDocument()
  })

  it('mostra "Série não encontrada" para id inexistente', async () => {
    renderApp('/serie/999')
    expect(await screen.findByText('Série não encontrada')).toBeInTheDocument()
  })

  it('navega da grade para os detalhes', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('show-card')
    await user.click(screen.getByRole('link', { name: 'Ver detalhes de Galactic Quest' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Galactic Quest' })).toBeInTheDocument()
  })
})

describe('Rota inexistente', () => {
  it('mostra página 404', () => {
    renderApp('/nao-existe')
    expect(screen.getByText('Página não encontrada')).toBeInTheDocument()
  })
})

describe('debounce', () => {
  it('não dispara busca a cada tecla', async () => {
    const fetchMock = mockTvMazeFetch()
    const user = userEvent.setup()
    renderApp('/')
    await screen.findAllByTestId('show-card')
    fetchMock.mockClear()

    await user.type(screen.getByRole('searchbox', { name: 'Buscar séries' }), 'crime')
    await screen.findByRole('heading', { name: 'Resultados para “crime”' })
    const searchCalls = fetchMock.mock.calls.filter(([url]) => String(url).includes('/search/shows'))
    expect(searchCalls.length).toBeLessThan(5)
    expect(String(searchCalls.at(-1)?.[0])).toContain('q=crime')
  })
})

