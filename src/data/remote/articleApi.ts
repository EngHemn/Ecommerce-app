import { articleClient } from "../api/client";
import { ArticleDtoSchema, articleFromDto, type Article, } from "../../domain/models/article";
import { z } from "zod";
export async function fetchArticles(tag = "technology", perPage = 20): Promise<Article[]> {
    const { data } = await articleClient.get("articles", {
        params: { tag, per_page: perPage },
    });
    const dtos = z.array(ArticleDtoSchema).parse(data);
    return dtos.map(articleFromDto).filter((a) => a.id !== 0);
}
