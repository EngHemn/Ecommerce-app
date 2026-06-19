import { useEffect } from "react";
import { useSyncFavorites } from "../query/favorites";
import { useAddressStore } from "../store/index";
import { getContainer } from "../../core/di/container";
import {
    setupOrderNotificationResponseListener,
    NotificationAction,
} from "../../data/notifications/orderNotifications";
import { OrderStatus } from "../../domain/models/order";
import { queryClient, queryKeys } from "../query/queryClient";

export type RootViewModelActions = {
    readonly initNotificationListener: () => () => void;
};

export function useRootViewModel(): RootViewModelActions {
    useSyncFavorites();
    useEffect(() => {
        void useAddressStore.getState().loadAddresses();
    }, []);
    const initNotificationListener = (): (() => void) => {
        const { orderRepository } = getContainer();
        return setupOrderNotificationResponseListener(async (orderId, action) => {
            let status: string | null = null;
            if (action === NotificationAction.RECEIVED)
                status = OrderStatus.RECEIVED;
            else if (action === NotificationAction.NOT_RECEIVED)
                status = OrderStatus.NOT_RECEIVED;
            if (status) {
                await orderRepository.updateOrderStatus(orderId, status);
                queryClient.invalidateQueries({ queryKey: queryKeys.orders("") });
            }
        });
    };
    return { initNotificationListener };
}
