import { useOrders } from "../query/orders";
import { useAuthStore } from "../store/index";
import type { Order } from "../../domain/models/order";
import { fromQuery, type ViewState } from "../types/state";
export type OrderHistoryViewState = ViewState<Order[]>;
export function useOrderHistoryViewModel(): {
    state: OrderHistoryViewState;
    actions: {
        refetch: () => void;
    };
} {
    const userId = useAuthStore((s) => s.user?.id ?? "guest");
    const query = useOrders(userId);
    const state: OrderHistoryViewState = {
        ...fromQuery(query.data, query.isLoading, query.isError, "Couldn't load orders"),
        isRefetching: query.isRefetching,
    };
    return { state, actions: { refetch: query.refetch } };
}
