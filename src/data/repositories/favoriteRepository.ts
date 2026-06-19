import type { Product } from "../../domain/models/product";
import { isFirebaseConfigured } from "../firebase/config";
import { firestoreFavoriteRemote } from "../firebase/firestoreFavorite";
export const favoriteRepository = {
    async getFavorites(userId: string): Promise<Product[]> {
        if (!isFirebaseConfigured())
            return [];
        return firestoreFavoriteRemote.getFavorites(userId);
    },
    async getFavoriteIds(userId: string): Promise<Set<string>> {
        if (!isFirebaseConfigured())
            return new Set();
        return firestoreFavoriteRemote.getFavoriteIds(userId);
    },
    async addFavorite(userId: string, product: Product): Promise<void> {
        if (!isFirebaseConfigured())
            return;
        await firestoreFavoriteRemote.addFavorite(userId, product);
    },
    async removeFavorite(userId: string, productId: string): Promise<void> {
        if (!isFirebaseConfigured())
            return;
        await firestoreFavoriteRemote.removeFavorite(userId, productId);
    },
    async toggleFavorite(userId: string, product: Product, currentlyFavorite: boolean): Promise<void> {
        if (!isFirebaseConfigured())
            return;
        if (currentlyFavorite) {
            await firestoreFavoriteRemote.removeFavorite(userId, product.id);
        }
        else {
            await firestoreFavoriteRemote.addFavorite(userId, product);
        }
    },
};
