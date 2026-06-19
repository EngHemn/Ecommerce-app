import { useState } from "react";
import { usePaymentMethods } from "../query/support";
import type { PaymentMethod } from "../../domain/models/payment";
import { fromQuery, type AsyncState } from "../types/state";
export type PaymentMethodsViewState = AsyncState<PaymentMethod[]> & {
    readonly expandedId: string | null;
};
export type PaymentMethodsViewModelActions = {
    readonly toggleItem: (id: string) => void;
};
export function usePaymentMethodsViewModel(): {
    state: PaymentMethodsViewState;
    actions: PaymentMethodsViewModelActions;
} {
    const query = usePaymentMethods();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const queryState = fromQuery(query.data, query.isLoading, query.isError, "Couldn't load payment methods");
    return {
        state: { ...queryState, expandedId },
        actions: {
            toggleItem: (id) => setExpandedId((cur) => (cur === id ? null : id)),
        },
    };
}
