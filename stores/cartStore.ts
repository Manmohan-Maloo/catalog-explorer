import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, FavoriteItem } from "@/types";

interface CartState {
  items: CartItem[];
  addItem: (item: FavoriteItem, quantity?: number) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === item.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
              ),
            };
          }
          const { id, title, description, price, discountPercentage, rating, category, thumbnail, availabilityStatus, stock } = item;
          return {
            items: [
              ...state.items,
              { id, title, description, price, discountPercentage, rating, category, thumbnail, availabilityStatus, stock, quantity },
            ],
          };
        }),

      removeItem: (id) =>
        set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.id !== id)
              : state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "catalog-cart",
      version: 1,
    }
  )
);
