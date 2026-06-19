import type { Category } from "../models/category";
import type { Product } from "../models/product";
export function filterCategoriesByQuery(categories: Category[], query: string): Category[] {
    if (query.trim().length === 0)
        return [];
    const q = query.toLowerCase();
    return categories.filter((c) => c.name.toLowerCase().includes(q));
}
export function filterProductsByQuery(products: Product[], query: string): Product[] {
    if (query.trim().length === 0)
        return [];
    const q = query.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q));
}
export function shouldPrefetchCatalogBeforeSearch(queryBlank: boolean, categoriesEmpty: boolean, productsEmpty: boolean, isLoading: boolean): boolean {
    return !queryBlank && categoriesEmpty && productsEmpty && !isLoading;
}
