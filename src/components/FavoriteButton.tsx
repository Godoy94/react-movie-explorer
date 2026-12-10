import { toFavorite, useFavorites } from '../hooks/useFavorites'
import type { Show } from '../types/tvmaze'

interface FavoriteButtonProps {
  show: Show
  variant?: 'overlay' | 'inline'
}

export function FavoriteButton({ show, variant = 'overlay' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(show.id)
  const label = active ? `Remover ${show.name} dos favoritos` : `Adicionar ${show.name} aos favoritos`

  return (
    <button
      type="button"
      className={`favorite-button${variant === 'inline' ? ' favorite-button--inline' : ''}${
        active ? ' favorite-button--active' : ''
      }`}
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        toggleFavorite(toFavorite(show))
      }}
    >
      <span aria-hidden="true">{active ? '♥' : '♡'}</span>
      {variant === 'inline' && <span>{active ? 'Nos favoritos' : 'Favoritar'}</span>}
    </button>
  )
}
