import { useFavoritesStore } from "../store/index";
import type { Product } from "../../domain/models/product";
export type FavoritesViewState = {
    readonly favorites: Product[];
};
export function useFavoritesViewModel(): {
    state: FavoritesViewState;
} {
    const favorites = useFavoritesStore((s) => s.favorites);
    return { state: { favorites } };
}
