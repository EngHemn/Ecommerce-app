import { useState, useMemo, useCallback } from "react";
import { useHomeFeed } from "../query/home";
import { useCartStore, useFavoritesStore } from "../store/index";
import { decorateProductsWithLocalState, resolveExclusiveCategorySelection, } from "../../domain/usecases/index";
import type { Category } from "../../domain/models/category";
import type { Product } from "../../domain/models/product";
import type { HomeFeedData } from "../../domain/models/homeFeed";
import { fromKindResult, type ViewState } from "../types/state";
export type HomeViewState = {
    readonly feed: ViewState<HomeFeedData>;
    readonly selectedCategory: Category | null;
};
export type HomeViewModelActions = {
    readonly selectCategory: (category: Category) => void;
    readonly refetch: () => void;
    readonly decorate: (products: Product[]) => Product[];
};
export function useHomeViewModel(): {
    state: HomeViewState;
    actions: HomeViewModelActions;
} {
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const query = useHomeFeed(selectedCategory?.name ?? null);
    const favoriteIdStr = useFavoritesStore((s) => s.favorites.map((p) => p.id).join(","));
    const cartIdStr = useCartStore((s) => s.items.map((i) => i.productId).join(","));
    const feed: ViewState<HomeFeedData> = {
        ...fromKindResult(query.data, query.isLoading, query.isError),
        isRefetching: query.isRefetching,
    };
    const decorate = useMemo((): ((products: Product[]) => Product[]) => {
        const favSet = new Set(favoriteIdStr ? favoriteIdStr.split(",") : []);
        const cartSet = new Set(cartIdStr ? cartIdStr.split(",") : []);
        return (list: Product[]) => decorateProductsWithLocalState(list, favSet, cartSet);
    }, [favoriteIdStr, cartIdStr]);
    const selectCategory = useCallback((category: Category): void => {
        setSelectedCategory((prev) => resolveExclusiveCategorySelection(prev, category));
    }, []);
    return {
        state: { feed, selectedCategory },
        actions: { selectCategory, refetch: query.refetch, decorate },
    };
}
