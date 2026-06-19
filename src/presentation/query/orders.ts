import { useQuery, useMutation, useQueryClient, } from "@tanstack/react-query";
import { queryKeys } from "./queryClient";
import { getContainer } from "../../core/di/container";
import type { Order } from "../../domain/models/order";
export function useOrders(userId: string) {
    const { orderRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.orders(userId),
        queryFn: () => orderRepository.getOrders(userId),
        enabled: userId.length > 0,
    });
}
export function useOrder(id: string) {
    const { orderRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.order(id),
        queryFn: () => orderRepository.getOrderById(id),
        enabled: id.length > 0,
    });
}
export function useSaveOrder() {
    const { orderRepository } = getContainer();
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (order: Order) => orderRepository.saveOrder(order),
        onSuccess: (saved) => {
            qc.invalidateQueries({ queryKey: queryKeys.orders(saved.userId) });
        },
    });
}
