import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryClient";
import { getContainer } from "../../core/di/container";
export function useFaq() {
    const { supportRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.faq,
        queryFn: () => supportRepository.getFaq(),
    });
}
export function useHelpCenter() {
    const { supportRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.helpCenter,
        queryFn: () => supportRepository.getHelpTopics(),
    });
}
export function usePaymentMethods() {
    const { supportRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.paymentMethods,
        queryFn: () => supportRepository.getPaymentMethods(),
    });
}
