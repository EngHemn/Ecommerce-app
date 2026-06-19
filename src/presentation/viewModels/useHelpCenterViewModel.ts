import { useState } from "react";
import { useHelpCenter } from "../query/support";
import type { HelpTopic } from "../../domain/models/support";
import { fromQuery, type AsyncState } from "../types/state";
export type HelpCenterViewState = AsyncState<HelpTopic[]> & {
    readonly expandedId: string | null;
};
export type HelpCenterViewModelActions = {
    readonly toggleItem: (id: string) => void;
};
export function useHelpCenterViewModel(): {
    state: HelpCenterViewState;
    actions: HelpCenterViewModelActions;
} {
    const query = useHelpCenter();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const queryState = fromQuery(query.data, query.isLoading, query.isError, "Couldn't load help topics");
    return {
        state: { ...queryState, expandedId },
        actions: {
            toggleItem: (id) => setExpandedId((cur) => (cur === id ? null : id)),
        },
    };
}
