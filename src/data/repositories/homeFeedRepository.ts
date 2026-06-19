import type { HomeFeedResult } from "../../domain/models/homeFeed";
import { productRepository } from "./productRepository";
import { categoryRepository } from "./categoryRepository";
export const homeFeedRepository = {
    async getHomeFeed(selectedCategory: string | null, limit: number, fetchCategories: boolean): Promise<HomeFeedResult> {
        try {
            const [categories, newProducts, discountedProducts, bestSellingProducts] = await Promise.all([
                fetchCategories ? categoryRepository.getCategories() : Promise.resolve([]),
                productRepository.getNewProducts(selectedCategory, limit),
                productRepository.getDiscountedProducts(selectedCategory, limit),
                productRepository.getBestSellingProducts(selectedCategory, limit),
            ]);
            return {
                kind: "Success",
                isOfflineData: false,
                data: { categories, newProducts, discountedProducts, bestSellingProducts },
            };
        }
        catch (e) {
            return {
                kind: "Error",
                message: e instanceof Error ? e.message : "Failed to load home feed",
            };
        }
    },
};
