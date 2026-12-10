import { createContext, useContext } from 'react'
import type { Show } from '../types/tvmaze'

export const FAVORITES_STORAGE_KEY = 'movie-explorer:favorites'

export type FavoriteShow = Pick<
  Show,
  'id' | 'name' | 'image' | 'genres' | 'rating' | 'premiered' | 'status' | 'weight'
>

export interface FavoritesContextValue {
  favorites: FavoriteShow[]
  isFavorite: (id: number) => boolean
  toggleFavorite: (show: FavoriteShow) => void
  removeFavorite: (id: number) => void
  clearFavorites: () => void
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function toFavorite(show: Show): FavoriteShow {
  const { id, name, image, genres, rating, premiered, status, weight } = show
  return { id, name, image, genres, rating, premiered, status, weight }
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites deve ser usado dentro de FavoritesProvider')
  return context
}
