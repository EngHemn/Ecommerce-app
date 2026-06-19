import type { Category } from "../../domain/models/category";
import { isFirebaseConfigured } from "../firebase/config";
import { firestoreCategoryRemote } from "../firebase/firestoreCategory";
import { SEED_CATEGORIES } from "../seed/catalog";
export const categoryRepository = {
    async getCategories(): Promise<Category[]> {
        if (isFirebaseConfigured()) {
            return firestoreCategoryRemote.getCategories();
        }
        await new Promise((r) => setTimeout(r, 120));
        return SEED_CATEGORIES.map((c) => ({ ...c }));
    },
};
