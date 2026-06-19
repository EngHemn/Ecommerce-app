import { create } from "zustand";
import { persist } from "zustand/middleware";
import { secureZustandStorage } from "./persist";
import type { Product } from "../../domain/models/product";
import { favoriteRepository } from "../../data/repositories/favoriteRepository";
import { isFirebaseConfigured } from "../../data/firebase/config";
interface FavoritesState {
    favorites: Product[];
    hydrated: boolean;
    setHydrated: () => void;
    setFavorites: (products: Product[]) => void;
    toggleLocal: (product: Product) => boolean;
    toggle: (product: Product, userId?: string | null) => void;
    isFavorite: (productId: string) => boolean;
    favoriteIds: () => Set<string>;
    clear: () => void;
    syncFromRemote: (userId: string) => Promise<void>;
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
    toggle: (product, userId) => {
        const exists = get().favorites.some((p) => p.id === product.id);
        const previous = get().favorites;
        if (exists) {
            set({ favorites: previous.filter((p) => p.id !== product.id) });
        }
        else {
            set({
                favorites: [{ ...product, isFavorite: true }, ...previous],
            });
        }
        if (userId && isFirebaseConfigured()) {
            favoriteRepository
                .toggleFavorite(userId, product, exists)
                .catch(() => set({ favorites: previous }));
        }
    },
    isFavorite: (productId) => get().favorites.some((p) => p.id === productId),
    favoriteIds: () => new Set(get().favorites.map((p) => p.id)),
    clear: () => set({ favorites: [] }),
    syncFromRemote: async (userId) => {
        if (!isFirebaseConfigured())
            return;
        const remote = await favoriteRepository.getFavorites(userId);
        set({ favorites: remote });
    },
}), {
    name: "@techhiem/favorites",
    storage: secureZustandStorage,
    partialize: (s) => ({ favorites: s.favorites }),
    onRehydrateStorage: () => (state) => state?.setHydrated(),
}));
