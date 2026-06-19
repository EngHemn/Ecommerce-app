import type { Category } from "../models/category";
export const HOME_FEED_PRODUCT_LIMIT = 5;
export function resolveExclusiveCategorySelection(currentSelected: Category | null, clickedCategory: Category | null): Category | null {
    return currentSelected?.name === clickedCategory?.name ? null : clickedCategory;
}
export type CatalogCategoryKey = "all" | "new" | "discount" | "sale" | string;
