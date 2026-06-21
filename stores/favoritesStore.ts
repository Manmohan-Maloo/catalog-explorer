import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FavoriteItem } from "@/types";

interface FavoritesState {
  favorites: FavoriteItem[];
  isFavorite: (id: number) => boolean;
  addFavorite: (item: FavoriteItem) => void;
  removeFavorite: (id: number) => void;
  toggleFavorite: (item: FavoriteItem) => void;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      isFavorite: (id) => get().favorites.some((f) => f.id === id),

      addFavorite: (item) =>
        set((state) => {
          if (state.favorites.some((f) => f.id === item.id)) return state;
          // Destructure to ensure only the minimal fields are persisted
          const { id, title, description, price, discountPercentage, rating, category, thumbnail } = item;
          return { favorites: [...state.favorites, { id, title, description, price, discountPercentage, rating, category, thumbnail }] };
        }),

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        })),

      toggleFavorite: (item) => {
        const { isFavorite, addFavorite, removeFavorite } = get();
        if (isFavorite(item.id)) {
          removeFavorite(item.id);
        } else {
          addFavorite(item);
        }
      },

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: "catalog-favorites",
      version: 1,
    }
  )
);
