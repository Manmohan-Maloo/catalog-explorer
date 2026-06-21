import { useFavoritesStore } from "@/stores/favoritesStore";

export function useFavorites() {
  const favorites = useFavoritesStore((s) => s.favorites);
  const isFavorite = useFavoritesStore((s) => s.isFavorite);
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite);
  const removeFavorite = useFavoritesStore((s) => s.removeFavorite);
  const clearFavorites = useFavoritesStore((s) => s.clearFavorites);

  return {
    favorites,
    count: favorites.length,
    isFavorite,
    toggle: toggleFavorite,
    remove: removeFavorite,
    clearFavorites,
  };
}
