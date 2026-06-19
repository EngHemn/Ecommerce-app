import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryClient";
import { getContainer } from "../../core/di/container";
import { HOME_FEED_PRODUCT_LIMIT } from "../../domain/usecases/home.usecase";
export function useHomeFeed(selectedCategory: string | null) {
    const { homeFeedRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.homeFeed(selectedCategory),
        queryFn: () => homeFeedRepository.getHomeFeed(selectedCategory, HOME_FEED_PRODUCT_LIMIT, true),
    });
}
