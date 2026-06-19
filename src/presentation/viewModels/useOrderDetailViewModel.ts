import { useOrder } from "../query/orders";
import type { Order } from "../../domain/models/order";
import { fromQuery, type ViewState } from "../types/state";
export type OrderDetailViewState = ViewState<Order>;
export function useOrderDetailViewModel(orderId: string): {
    state: OrderDetailViewState;
    actions: {
        refetch: () => void;
    };
} {
    const query = useOrder(orderId);
    const state: OrderDetailViewState = {
        ...fromQuery(query.data, query.isLoading, query.isError, "Order not found"),
        isRefetching: query.isRefetching,
    };
    return { state, actions: { refetch: query.refetch } };
}
