import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryClient";
import { getContainer } from "../../core/di/container";
export function useAllProducts() {
    const { productRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.products,
        queryFn: () => productRepository.getAllProducts(),
    });
}
export function useCatalogProducts(categoryKey: string) {
    const { productRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.productCatalog(categoryKey),
        queryFn: () => productRepository.getProductsForCatalogCategory(categoryKey),
    });
}
export function useProduct(id: string) {
    const { productRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.product(id),
        queryFn: () => productRepository.getProductById(id),
        enabled: id.length > 0,
    });
}
