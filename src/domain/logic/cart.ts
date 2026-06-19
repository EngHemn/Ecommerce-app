import { SERVICE_FEE, type CartItem, type CartSummary } from "../models/cart";
import type { Product } from "../models/product";
export function computeCartSummary(items: CartItem[]): CartSummary {
    if (items.length === 0) {
        return {
            itemsTotalPrice: 0,
            totalSavings: 0,
            serviceFee: SERVICE_FEE,
            totalPrice: SERVICE_FEE,
        };
    }
    const itemsTotalPrice = items.reduce((sum, it) => sum + it.originalPrice * it.quantity, 0);
    const totalSavings = items.reduce((sum, it) => sum + (it.originalPrice - it.price) * it.quantity, 0);
    const itemsSubtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
    return {
        itemsTotalPrice,
        totalSavings,
        serviceFee: SERVICE_FEE,
        totalPrice: itemsSubtotal + SERVICE_FEE,
    };
}
export function cartLineId(productId: string, color: string): string {
    return `${productId}_${color}`;
}
export function buildCartLineForProduct(product: Product, colorName: string, quantity = 1): CartItem {
    const productId = product.id ?? "";
    return {
        id: cartLineId(productId, colorName),
        productId,
        productName: product.name,
        productImage: product.bigimageUrl,
        price: product.price,
        originalPrice: product.iniPrice > 0 ? product.iniPrice : product.price,
        color: colorName,
        quantity,
    };
}
export function canDecrementCartLineQuantity(quantityInCart: number): boolean {
    return quantityInCart > 0;
}
