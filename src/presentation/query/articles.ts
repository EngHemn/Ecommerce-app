import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryClient";
import { getContainer } from "../../core/di/container";
export function useArticles() {
    const { articleRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.articles,
        queryFn: () => articleRepository.getArticles(),
    });
}
