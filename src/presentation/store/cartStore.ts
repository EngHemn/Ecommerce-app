import { create } from "zustand";
import { persist } from "zustand/middleware";
import { secureZustandStorage } from "./persist";
import type { CartItem } from "../../domain/models/cart";
import type { Product } from "../../domain/models/product";
import { buildCartLineForProduct, cartLineId, computeCartSummary, } from "../../domain/logic/cart";
import type { CartSummary } from "../../domain/models/cart";
interface CartState {
    items: CartItem[];
    hydrated: boolean;
    setHydrated: () => void;
    addProduct: (product: Product, colorName: string, quantity?: number) => void;
    incrementLine: (productId: string, color: string) => void;
    decrementLine: (productId: string, color: string) => void;
    removeLine: (productId: string, color: string) => void;
    getQuantity: (productId: string, color: string) => number;
    clear: () => void;
    summary: () => CartSummary;
    totalCount: () => number;
}
export const useCartStore = create<CartState>()(persist((set, get) => ({
    items: [],
    hydrated: false,
    setHydrated: () => set({ hydrated: true }),
    addProduct: (product, colorName, quantity = 1) => {
        const id = cartLineId(product.id ?? "", colorName);
        const items = get().items;
        const existing = items.find((it) => it.id === id);
        if (existing) {
            set({
                items: items.map((it) => it.id === id ? { ...it, quantity: it.quantity + quantity } : it),
            });
        }
        else {
            set({
                items: [...items, buildCartLineForProduct(product, colorName, quantity)],
            });
        }
    },
    incrementLine: (productId, color) => {
        const id = cartLineId(productId, color);
        set({
            items: get().items.map((it) => it.id === id ? { ...it, quantity: it.quantity + 1 } : it),
        });
    },
    decrementLine: (productId, color) => {
        const id = cartLineId(productId, color);
        const target = get().items.find((it) => it.id === id);
        if (!target)
            return;
        if (target.quantity <= 1) {
            set({ items: get().items.filter((it) => it.id !== id) });
        }
        else {
            set({
                items: get().items.map((it) => it.id === id ? { ...it, quantity: it.quantity - 1 } : it),
            });
        }
    },
    removeLine: (productId, color) => {
        const id = cartLineId(productId, color);
        set({ items: get().items.filter((it) => it.id !== id) });
    },
    getQuantity: (productId, color) => {
        const id = cartLineId(productId, color);
        return get().items.find((it) => it.id === id)?.quantity ?? 0;
    },
    clear: () => set({ items: [] }),
    summary: () => computeCartSummary(get().items),
    totalCount: () => get().items.reduce((sum, it) => sum + it.quantity, 0),
}), {
    name: "@techhiem/cart",
    storage: secureZustandStorage,
    partialize: (s) => ({ items: s.items }),
    onRehydrateStorage: () => (state) => state?.setHydrated(),
}));
