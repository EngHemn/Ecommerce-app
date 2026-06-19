import { useState, useEffect } from "react";
import { useProduct } from "../query/products";
import { useCartStore, useFavoritesStore, useAuthStore } from "../store/index";
import { defaultProductColor } from "../../domain/usecases/product.usecase";
import type { Product, ProductColor } from "../../domain/models/product";
import { fromQuery, type ViewState } from "../types/state";
export type ProductDetailViewState = ViewState<Product> & {
    readonly selectedColor: ProductColor | null;
    readonly isFavorite: boolean;
    readonly quantityInCart: number;
};
export type ProductDetailViewModelActions = {
    readonly selectColor: (color: ProductColor) => void;
    readonly toggleFavorite: () => void;
    readonly addToCart: () => void;
    readonly incrementCart: () => void;
    readonly decrementCart: () => void;
    readonly refetch: () => void;
};
export function useProductDetailViewModel(productId: string): {
    state: ProductDetailViewState;
    actions: ProductDetailViewModelActions;
} {
    const query = useProduct(productId);
    const product = query.data ?? null;
    const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
    useEffect(() => {
        if (product && !selectedColor) {
            setSelectedColor(defaultProductColor(product));
        }
    }, [product, selectedColor]);
    const user = useAuthStore((s) => s.user);
    const isFavorite = useFavoritesStore((s) => product ? s.isFavorite(product.id) : false);
    const toggleStore = useFavoritesStore((s) => s.toggle);
    const addProduct = useCartStore((s) => s.addProduct);
    const incrementLine = useCartStore((s) => s.incrementLine);
    const decrementLine = useCartStore((s) => s.decrementLine);
    const cartItems = useCartStore((s) => s.items);
    const colorName = selectedColor?.name ?? "";
    const quantityInCart = cartItems.find((i) => i.productId === (product?.id ?? "") && i.color === colorName)?.quantity ?? 0;
    const queryState: ViewState<Product> = {
        ...fromQuery(query.data, query.isLoading, query.isError, "Product not found"),
        isRefetching: query.isRefetching,
    };
    return {
        state: {
            ...queryState,
            selectedColor,
            isFavorite,
            quantityInCart,
        },
        actions: {
            selectColor: setSelectedColor,
            toggleFavorite: () => {
                if (product)
                    toggleStore(product, user?.id ?? null);
            },
            addToCart: () => {
                if (product)
                    addProduct(product, colorName);
            },
            incrementCart: () => {
                if (product)
                    incrementLine(product.id, colorName);
            },
            decrementCart: () => {
                if (product)
                    decrementLine(product.id, colorName);
            },
            refetch: query.refetch,
        },
    };
}
