import type { Article } from "../models/article";
export interface IArticleRepository {
    getArticles(): Promise<Article[]>;
}
