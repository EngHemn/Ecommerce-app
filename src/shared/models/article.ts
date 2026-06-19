import { z } from "zod";
export const ArticleSchema = z.object({
    id: z.number(),
    title: z.string(),
    description: z.string(),
    imageUrl: z.string(),
    authorName: z.string(),
    readablePublishDate: z.string(),
    readingTimeMinutes: z.number(),
    publicReactionsCount: z.number(),
    commentsCount: z.number(),
});
export type Article = z.infer<typeof ArticleSchema>;
export const ArticleDtoSchema = z.object({
    id: z.number().nullable().optional(),
    title: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    social_image: z.string().nullable().optional(),
    cover_image: z.string().nullable().optional(),
    readable_publish_date: z.string().nullable().optional(),
    reading_time_minutes: z.number().nullable().optional(),
    public_reactions_count: z.number().nullable().optional(),
    comments_count: z.number().nullable().optional(),
    user: z.object({ name: z.string().nullable().optional() }).nullable().optional(),
});
export type ArticleDto = z.infer<typeof ArticleDtoSchema>;
export function articleFromDto(dto: ArticleDto): Article {
    return {
        id: dto.id ?? 0,
        title: dto.title ?? "",
        description: dto.description ?? "",
        imageUrl: dto.cover_image ?? dto.social_image ?? "",
        authorName: dto.user?.name ?? "",
        readablePublishDate: dto.readable_publish_date ?? "",
        readingTimeMinutes: dto.reading_time_minutes ?? 0,
        publicReactionsCount: dto.public_reactions_count ?? 0,
        commentsCount: dto.comments_count ?? 0,
    };
}
