import type { Product } from "../models/product";
export interface IProductRepository {
    getAllProducts(): Promise<Product[]>;
    getProductsByCategory(category: string): Promise<Product[]>;
    getProductsByBrand(brand: string): Promise<Product[]>;
    getProductsSortedBy(field: keyof Product, descending: boolean, limitCount?: number | null): Promise<Product[]>;
    getDiscountedProducts(category?: string | null, limitCount?: number | null): Promise<Product[]>;
    getNewProducts(category?: string | null, limitCount?: number | null): Promise<Product[]>;
    getBestSellingProducts(category?: string | null, limitCount?: number | null): Promise<Product[]>;
    getMostSearchedProducts(limitCount?: number | null): Promise<Product[]>;
    getInStockProducts(): Promise<Product[]>;
    getProductById(productId: string): Promise<Product | null>;
    getProductsForCatalogCategory(categoryName: string): Promise<Product[]>;
}
