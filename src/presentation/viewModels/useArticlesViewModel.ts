import { useArticles } from "../query/articles";
import type { Article } from "../../domain/models/article";
import { fromQuery, type ViewState } from "../types/state";
export type ArticlesViewState = ViewState<Article[]>;
export function useArticlesViewModel(): {
    state: ArticlesViewState;
    actions: {
        refetch: () => void;
    };
} {
    const query = useArticles();
    const state: ArticlesViewState = {
        ...fromQuery(query.data, query.isLoading, query.isError, "Couldn't load articles"),
        isRefetching: query.isRefetching,
    };
    return {
        state,
        actions: { refetch: query.refetch },
    };
}
