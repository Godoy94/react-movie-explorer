import { NavLink, Outlet, ScrollRestoration } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'
import { SearchBar } from './SearchBar'

export function Layout() {
  const { favorites } = useFavorites()

  return (
    <div className="app">
      <header className="header">
        <div className="container header__inner">
          <NavLink to="/" className="brand" aria-label="Explorador de Séries - início">
            <span className="brand__logo" aria-hidden="true">
              ▶
            </span>
            <span>
              Série<span>Explorer</span>
            </span>
          </NavLink>
          <SearchBar />
          <nav className="nav" aria-label="Navegação principal">
            <NavLink to="/" end>
              Início
            </NavLink>
            <NavLink to="/favoritos">
              Favoritos
              {favorites.length > 0 && (
                <span className="nav__count" aria-label={`${favorites.length} favoritos`}>
                  {favorites.length}
                </span>
              )}
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          Dados fornecidos pela{' '}
          <a href="https://www.tvmaze.com/api" target="_blank" rel="noreferrer">
            API do TVMaze
          </a>
          . Projeto de portfólio de Gustavo Godoy.
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  )
}
