import type { Product } from "../../domain/models/product";
import { isFirebaseConfigured } from "../firebase/config";
import { firestoreProductRemote } from "../firebase/firestoreProduct";
import { SEED_PRODUCTS } from "../seed/catalog";
function clone(products: Product[]): Product[] {
    return products.map((p) => ({ ...p }));
}
function applyLimit(products: Product[], limit?: number | null): Product[] {
    return limit != null ? products.slice(0, limit) : products;
}
async function simulate<T>(value: T): Promise<T> {
    await new Promise((r) => setTimeout(r, 120));
    return value;
}
const seedProductRepository = {
    async getAllProducts(): Promise<Product[]> {
        return simulate(clone(SEED_PRODUCTS));
    },
    async getProductsByCategory(category: string): Promise<Product[]> {
        return simulate(clone(SEED_PRODUCTS.filter((p) => p.category === category)));
    },
    async getProductsByBrand(brand: string): Promise<Product[]> {
        return simulate(clone(SEED_PRODUCTS.filter((p) => p.brand === brand)));
    },
    async getProductsSortedBy(field: keyof Product, descending: boolean, limitCount?: number | null): Promise<Product[]> {
        const sorted = clone(SEED_PRODUCTS).sort((a, b) => {
            const av = a[field] as unknown as number;
            const bv = b[field] as unknown as number;
            return descending ? bv - av : av - bv;
        });
        return simulate(applyLimit(sorted, limitCount));
    },
    async getDiscountedProducts(category?: string | null, limitCount?: number | null): Promise<Product[]> {
        let items = SEED_PRODUCTS.filter((p) => p.isDiscount);
        if (category)
            items = items.filter((p) => p.category === category);
        return simulate(applyLimit(clone(items), limitCount));
    },
    async getNewProducts(category?: string | null, limitCount?: number | null): Promise<Product[]> {
        let items = clone(SEED_PRODUCTS).sort((a, b) => b.date - a.date);
        if (category)
            items = items.filter((p) => p.category === category);
        return simulate(applyLimit(items, limitCount));
    },
    async getBestSellingProducts(category?: string | null, limitCount?: number | null): Promise<Product[]> {
        let items = clone(SEED_PRODUCTS).sort((a, b) => b.numberSale - a.numberSale);
        if (category)
            items = items.filter((p) => p.category === category);
        return simulate(applyLimit(items, limitCount));
    },
    async getMostSearchedProducts(limitCount?: number | null): Promise<Product[]> {
        const items = clone(SEED_PRODUCTS).sort((a, b) => b.numSearch - a.numSearch);
        return simulate(applyLimit(items, limitCount));
    },
    async getInStockProducts(): Promise<Product[]> {
        return simulate(clone(SEED_PRODUCTS.filter((p) => p.stock > 0)));
    },
    async getProductById(productId: string): Promise<Product | null> {
        return simulate(clone(SEED_PRODUCTS).find((p) => p.id === productId) ?? null);
    },
    async getProductsForCatalogCategory(categoryName: string): Promise<Product[]> {
        switch (categoryName) {
            case "all":
                return this.getAllProducts();
            case "new":
                return this.getNewProducts();
            case "discount":
                return this.getDiscountedProducts();
            case "sale":
                return this.getBestSellingProducts();
            default:
                return this.getProductsByCategory(categoryName);
        }
    },
};
const firestoreProductRepository = {
    getAllProducts: () => firestoreProductRemote.getAllProducts(),
    getProductsByCategory: (category: string) => firestoreProductRemote.getProductsByCategory(category),
    getProductsByBrand: (brand: string) => firestoreProductRemote.getProductsByBrand(brand),
    getProductsSortedBy: (field: keyof Product, descending: boolean, limitCount?: number | null) => firestoreProductRemote.getProductsSortedBy(field, descending, limitCount),
    getDiscountedProducts: (category?: string | null, limitCount?: number | null) => firestoreProductRemote.getDiscountedProducts(category, limitCount),
    getNewProducts: (category?: string | null, limitCount?: number | null) => firestoreProductRemote.getNewProducts(category, limitCount),
    getBestSellingProducts: (category?: string | null, limitCount?: number | null) => firestoreProductRemote.getBestSellingProducts(category, limitCount),
    getMostSearchedProducts: (limitCount?: number | null) => firestoreProductRemote.getMostSearchedProducts(limitCount),
    getInStockProducts: () => firestoreProductRemote.getInStockProducts(),
    getProductById: (productId: string) => firestoreProductRemote.getProductById(productId),
    async getProductsForCatalogCategory(categoryName: string): Promise<Product[]> {
        switch (categoryName) {
            case "all":
                return this.getAllProducts();
            case "new":
                return this.getNewProducts();
            case "discount":
                return this.getDiscountedProducts();
            case "sale":
                return this.getBestSellingProducts();
            default:
                return this.getProductsByCategory(categoryName);
        }
    },
};
export const productRepository = isFirebaseConfigured()
    ? firestoreProductRepository
    : seedProductRepository;
