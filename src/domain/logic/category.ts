import type { Category } from "../models/category";
import type { ProductColor } from "../models/product";
export function extractDistinctSortedBrands(categories: Category[]): string[] {
    const brands = categories.flatMap((c) => c.brands);
    return Array.from(new Set(brands)).sort((a, b) => a.localeCompare(b));
}
export function extractDistinctColorsSortedByName(categories: Category[]): ProductColor[] {
    const seen = new Set<string>();
    const result: ProductColor[] = [];
    for (const color of categories.flatMap((c) => c.colors)) {
        if (!seen.has(color.name)) {
            seen.add(color.name);
            result.push(color);
        }
    }
    return result.sort((a, b) => a.name.localeCompare(b.name));
}
export function filterCategoriesByBrandAndColor(categories: Category[], selectedBrand: string | null, selectedColorName: string | null): Category[] {
    let filtered = categories;
    if (selectedBrand != null) {
        filtered = filtered.filter((c) => c.brands.includes(selectedBrand));
    }
    if (selectedColorName != null) {
        filtered = filtered.filter((c) => c.colors.some((col) => col.name === selectedColorName));
    }
    return filtered;
}
export function toggleExclusiveSelection<T>(current: T | null, candidate: T | null): T | null {
    return current === candidate ? null : candidate;
}
export function findCategoryByName(categories: Category[], name: string): Category | undefined {
    return categories.find((c) => c.name === name);
}
