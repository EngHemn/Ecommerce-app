import type { Product } from "../models/product";
export interface IFavoriteRepository {
    getFavorites(userId: string): Promise<Product[]>;
    getFavoriteIds(userId: string): Promise<Set<string>>;
    addFavorite(userId: string, product: Product): Promise<void>;
    removeFavorite(userId: string, productId: string): Promise<void>;
    toggleFavorite(userId: string, product: Product, currentlyFavorite: boolean): Promise<void>;
}
