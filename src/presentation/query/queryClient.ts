import { QueryClient } from "@tanstack/react-query";
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            staleTime: 1000 * 60 * 5,
            refetchOnWindowFocus: false,
        },
    },
});
export const queryKeys = {
    products: ["products"] as const,
    productCatalog: (categoryKey: string) => ["products", "catalog", categoryKey] as const,
    product: (id: string) => ["products", "detail", id] as const,
    categories: ["categories"] as const,
    articles: ["articles"] as const,
    homeFeed: (categoryName: string | null) => ["homeFeed", categoryName] as const,
    orders: (userId: string) => ["orders", userId] as const,
    order: (id: string) => ["orders", "detail", id] as const,
    faq: ["faq"] as const,
    helpCenter: ["helpCenter"] as const,
    paymentMethods: ["paymentMethods"] as const,
    favorites: (userId: string) => ["favorites", userId] as const,
};
