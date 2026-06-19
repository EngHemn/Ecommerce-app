import { create } from "zustand";
import { persist } from "zustand/middleware";
import { secureZustandStorage } from "./persist";
import type { Product } from "../models/product";
interface FavoritesState {
    favorites: Product[];
    hydrated: boolean;
    setHydrated: () => void;
    setFavorites: (products: Product[]) => void;
    toggleLocal: (product: Product) => boolean;
    isFavorite: (productId: string) => boolean;
    favoriteIds: () => Set<string>;
    clear: () => void;
}
export const useFavoritesStore = create<FavoritesState>()(persist((set, get) => ({
    favorites: [],
    hydrated: false,
    setHydrated: () => set({ hydrated: true }),
    setFavorites: (products) => set({ favorites: products.map((p) => ({ ...p, isFavorite: true })) }),
    toggleLocal: (product) => {
        const exists = get().favorites.some((p) => p.id === product.id);
        if (exists) {
            set({ favorites: get().favorites.filter((p) => p.id !== product.id) });
        }
        else {
            set({ favorites: [{ ...product, isFavorite: true }, ...get().favorites] });
        }
        return !exists;
    },
    isFavorite: (productId) => get().favorites.some((p) => p.id === productId),
    favoriteIds: () => new Set(get().favorites.map((p) => p.id)),
    clear: () => set({ favorites: [] }),
}), {
    name: "@techhiem/favorites",
    storage: secureZustandStorage,
    partialize: (s) => ({ favorites: s.favorites }),
    onRehydrateStorage: () => (state) => state?.setHydrated(),
}));
