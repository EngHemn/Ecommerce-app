import { useState, useMemo } from "react";
import { useAllProducts } from "../query/products";
import { useCategories } from "../query/categories";
import { filterProductsByQuery, filterCategoriesByQuery, } from "../../domain/usecases/search.usecase";
import type { Product } from "../../domain/models/product";
import type { Category } from "../../domain/models/category";
export type SearchTab = 0 | 1;
export type SearchViewState = {
    readonly query: string;
    readonly tab: SearchTab;
    readonly filteredProducts: Product[];
    readonly filteredCategories: Category[];
    readonly isLoading: boolean;
};
export type SearchViewModelActions = {
    readonly setQuery: (q: string) => void;
    readonly setTab: (tab: SearchTab) => void;
    readonly clearQuery: () => void;
};
export function useSearchViewModel(): {
    state: SearchViewState;
    actions: SearchViewModelActions;
} {
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState<SearchTab>(0);
    const { data: products = [], isLoading: productsLoading } = useAllProducts();
    const { data: categories = [], isLoading: categoriesLoading } = useCategories();
    const filteredProducts = useMemo(() => filterProductsByQuery(products, query), [products, query]);
    const filteredCategories = useMemo(() => filterCategoriesByQuery(categories, query), [categories, query]);
    return {
        state: {
            query,
            tab,
            filteredProducts,
            filteredCategories,
            isLoading: productsLoading || categoriesLoading,
        },
        actions: {
            setQuery,
            setTab,
            clearQuery: () => setQuery(""),
        },
    };
}
