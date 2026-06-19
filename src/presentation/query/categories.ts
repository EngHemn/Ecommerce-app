import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryClient";
import { getContainer } from "../../core/di/container";
export function useCategories() {
    const { categoryRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.categories,
        queryFn: () => categoryRepository.getCategories(),
    });
}
