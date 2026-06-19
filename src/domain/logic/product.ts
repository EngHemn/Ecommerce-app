import type { Product, ProductColor } from "../models/product";
export function defaultProductColor(product: Product | null | undefined): ProductColor | null {
    return product?.colors?.[0] ?? null;
}
export function decorateProductsWithLocalState(products: Product[], favoriteIds: Set<string>, cartProductIds: Set<string>): Product[] {
    return products.map((product) => ({
        ...product,
        isFavorite: favoriteIds.has(product.id),
        isInCart: cartProductIds.has(product.id),
    }));
}
export function filterProductsByBrandAndColor(products: Product[], selectedBrand: string | null, selectedColorName: string | null): Product[] {
    let filtered = products;
    if (selectedBrand != null) {
        filtered = filtered.filter((p) => p.brand === selectedBrand);
    }
    if (selectedColorName != null) {
        filtered = filtered.filter((p) => p.colorsName.includes(selectedColorName));
    }
    return filtered;
}
