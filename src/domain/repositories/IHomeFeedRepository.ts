import type { HomeFeedResult } from "../models/homeFeed";
export interface IHomeFeedRepository {
    getHomeFeed(selectedCategory: string | null, limit: number, fetchCategories: boolean): Promise<HomeFeedResult>;
}
