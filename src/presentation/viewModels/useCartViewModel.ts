import { useCartStore } from "../store/index";
import { computeCartSummary } from "../../domain/usecases/cart.usecase";
import type { CartItem, CartSummary } from "../../domain/models/cart";
export type CartViewState = {
    readonly items: CartItem[];
    readonly summary: CartSummary;
    readonly isEmpty: boolean;
};
export type CartViewModelActions = {
    readonly increment: (productId: string, color: string) => void;
    readonly decrement: (productId: string, color: string) => void;
    readonly remove: (productId: string, color: string) => void;
};
export function useCartViewModel(): {
    state: CartViewState;
    actions: CartViewModelActions;
} {
    const items = useCartStore((s) => s.items);
    const increment = useCartStore((s) => s.incrementLine);
    const decrement = useCartStore((s) => s.decrementLine);
    const remove = useCartStore((s) => s.removeLine);
    const summary = computeCartSummary(items);
    return {
        state: { items, summary, isEmpty: items.length === 0 },
        actions: { increment, decrement, remove },
    };
}
