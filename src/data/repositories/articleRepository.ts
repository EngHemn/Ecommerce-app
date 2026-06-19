import type { Article } from "../../domain/models/article";
import { fetchArticles } from "../remote/articleApi";
export const articleRepository = {
    async getArticles(): Promise<Article[]> {
        return fetchArticles();
    },
};
