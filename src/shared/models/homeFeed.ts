import type { Category } from "./category";
import type { Product } from "./product";
export interface HomeFeedData {
    categories: Category[];
    newProducts: Product[];
    discountedProducts: Product[];
    bestSellingProducts: Product[];
}
export function homeFeedHasContent(data: HomeFeedData): boolean {
    return (data.categories.length > 0 ||
        data.newProducts.length > 0 ||
        data.discountedProducts.length > 0 ||
        data.bestSellingProducts.length > 0);
}
export type HomeFeedResult = {
    kind: "Success";
    data: HomeFeedData;
    isOfflineData: boolean;
} | {
    kind: "Offline";
    cachedData: HomeFeedData | null;
} | {
    kind: "Error";
    message: string;
};
