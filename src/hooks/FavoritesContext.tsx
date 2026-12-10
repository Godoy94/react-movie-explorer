import { useCallback, useMemo, type ReactNode } from 'react'
import { FavoritesContext, type FavoriteShow, FAVORITES_STORAGE_KEY } from './useFavorites'
import { useLocalStorage } from './useLocalStorage'

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<FavoriteShow[]>(FAVORITES_STORAGE_KEY, [])

  const isFavorite = useCallback((id: number) => favorites.some((fav) => fav.id === id), [favorites])

  const toggleFavorite = useCallback(
    (show: FavoriteShow) => {
      setFavorites((prev) =>
        prev.some((fav) => fav.id === show.id) ? prev.filter((fav) => fav.id !== show.id) : [show, ...prev],
      )
    },
    [setFavorites],
  )

  const removeFavorite = useCallback(
    (id: number) => setFavorites((prev) => prev.filter((fav) => fav.id !== id)),
    [setFavorites],
  )

  const clearFavorites = useCallback(() => setFavorites([]), [setFavorites])

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites }),
    [favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
