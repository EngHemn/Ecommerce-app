import { useState } from "react";
import { useFaq } from "../query/support";
import type { FAQ } from "../../domain/models/support";
import { fromQuery, type AsyncState } from "../types/state";
export type FaqViewState = AsyncState<FAQ[]> & {
    readonly expandedId: string | null;
};
export type FaqViewModelActions = {
    readonly toggleItem: (id: string) => void;
};
export function useFaqViewModel(): {
    state: FaqViewState;
    actions: FaqViewModelActions;
} {
    const query = useFaq();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const queryState = fromQuery(query.data, query.isLoading, query.isError, "Couldn't load FAQ");
    return {
        state: { ...queryState, expandedId },
        actions: {
            toggleItem: (id) => setExpandedId((cur) => (cur === id ? null : id)),
        },
    };
}
