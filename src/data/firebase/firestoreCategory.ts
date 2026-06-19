import { collection, getDocs } from "firebase/firestore";
import { db } from "./config";
import { FirestoreCollections } from "./collections";
import { firestoreDocToCategory } from "./mappers";
import type { Category } from "../../domain/models/category";
const categoriesRef = collection(db, FirestoreCollections.categories);
export const firestoreCategoryRemote = {
    async getCategories(): Promise<Category[]> {
        const snap = await getDocs(categoriesRef);
        return snap.docs.map((d) => firestoreDocToCategory(d.data() as Record<string, unknown>));
    },
};
