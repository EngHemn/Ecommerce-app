import { useState, useMemo } from "react";
import { useCategories } from "../query/categories";
import { extractDistinctSortedBrands, extractDistinctColorsSortedByName, filterCategoriesByBrandAndColor, toggleExclusiveSelection, } from "../../domain/usecases/category.usecase";
import type { Category } from "../../domain/models/category";
import type { ProductColor } from "../../domain/models/product";
import { fromQuery, type ViewState } from "../types/state";
export type CategoriesViewState = ViewState<Category[]> & {
    readonly visibleCategories: Category[];
    readonly brands: string[];
    readonly colors: ProductColor[];
    readonly selectedBrand: string | null;
    readonly selectedColor: string | null;
};
export type CategoriesViewModelActions = {
    readonly selectBrand: (brand: string) => void;
    readonly selectColor: (color: string) => void;
    readonly refetch: () => void;
};
export function useCategoriesViewModel(): {
    state: CategoriesViewState;
    actions: CategoriesViewModelActions;
} {
    const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const query = useCategories();
    const categories = query.data ?? [];
    const queryState: ViewState<Category[]> = {
        ...fromQuery(query.data, query.isLoading, query.isError, "Couldn't load categories"),
        isRefetching: query.isRefetching,
    };
    const brands = useMemo(() => extractDistinctSortedBrands(categories), [categories]);
    const colors = useMemo(() => extractDistinctColorsSortedByName(categories), [categories]);
    const visibleCategories = useMemo(() => filterCategoriesByBrandAndColor(categories, selectedBrand, selectedColor), [categories, selectedBrand, selectedColor]);
    return {
        state: {
            ...queryState,
            visibleCategories,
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
