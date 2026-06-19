import { useState, useMemo } from "react";
import { useCatalogProducts } from "../query/products";
import { useCartStore, useFavoritesStore } from "../store/index";
import { filterProductsByBrandAndColor, decorateProductsWithLocalState, } from "../../domain/usecases/product.usecase";
import { toggleExclusiveSelection } from "../../domain/usecases/category.usecase";
import type { Product, ProductColor } from "../../domain/models/product";
import { fromQuery, type ViewState } from "../types/state";
export type CatalogProductsViewState = ViewState<Product[]> & {
    readonly visibleProducts: Product[];
    readonly brands: string[];
    readonly colors: ProductColor[];
    readonly selectedBrand: string | null;
    readonly selectedColor: string | null;
};
export type CatalogProductsViewModelActions = {
    readonly selectBrand: (brand: string) => void;
    readonly selectColor: (color: string) => void;
    readonly refetch: () => void;
};
export function useCatalogProductsViewModel(categoryKey: string): {
    state: CatalogProductsViewState;
    actions: CatalogProductsViewModelActions;
} {
    const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const query = useCatalogProducts(categoryKey);
    const products = query.data ?? [];
    const queryState: ViewState<Product[]> = {
        ...fromQuery(query.data, query.isLoading, query.isError, "Couldn't load products"),
        isRefetching: query.isRefetching,
    };
    const favoriteIdStr = useFavoritesStore((s) => s.favorites.map((p) => p.id).join(","));
    const cartIdStr = useCartStore((s) => s.items.map((i) => i.productId).join(","));
    const brands = useMemo(() => Array.from(new Set(products.map((p) => p.brand))).sort((a, b) => a.localeCompare(b)), [products]);
    const colors = useMemo<ProductColor[]>(() => {
        const map = new Map<string, ProductColor>();
        for (const p of products)
            for (const col of p.colors)
                if (!map.has(col.name))
                    map.set(col.name, col);
        return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
    }, [products]);
    const visibleProducts = useMemo(() => {
        const favSet = new Set(favoriteIdStr ? favoriteIdStr.split(",") : []);
        const cartSet = new Set(cartIdStr ? cartIdStr.split(",") : []);
        const filtered = filterProductsByBrandAndColor(products, selectedBrand, selectedColor);
        return decorateProductsWithLocalState(filtered, favSet, cartSet);
    }, [products, selectedBrand, selectedColor, favoriteIdStr, cartIdStr]);
    return {
        state: {
            ...queryState,
            visibleProducts,
            brands,
            colors,
            selectedBrand,
            selectedColor,
        },
        actions: {
            selectBrand: (b) => setSelectedBrand((cur) => toggleExclusiveSelection(cur, b)),
            selectColor: (c) => setSelectedColor((cur) => toggleExclusiveSelection(cur, c)),
            refetch: query.refetch,
        },
    };
}
