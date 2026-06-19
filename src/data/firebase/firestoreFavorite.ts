import { collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc, } from "firebase/firestore";
import { db } from "./config";
import { FirestoreCollections } from "./collections";
import { firestoreDocToProduct, productToFirestore } from "./mappers";
import type { Product } from "../../domain/models/product";
function favoritesRef(userId: string) {
    return collection(db, FirestoreCollections.users, userId, FirestoreCollections.favorites);
}
export const firestoreFavoriteRemote = {
    async getFavorites(userId: string): Promise<Product[]> {
        const snap = await getDocs(favoritesRef(userId));
        return snap.docs.map((d) => {
            const product = firestoreDocToProduct(d.id, d.data() as Record<string, unknown>);
            return { ...product, isFavorite: true, isInCart: false };
        });
    },
    async getFavoriteIds(userId: string): Promise<Set<string>> {
        const snap = await getDocs(favoritesRef(userId));
        return new Set(snap.docs.map((d) => d.id));
    },
    async addFavorite(userId: string, product: Product): Promise<void> {
        const productId = product.id;
        if (!productId)
            throw new Error("Product id is required");
        const payload: Record<string, unknown> = {
            productId,
            createdAt: serverTimestamp(),
            ...productToFirestore({ ...product, isFavorite: true, isInCart: false }),
        };
        await setDoc(doc(favoritesRef(userId), productId), payload);
    },
    async removeFavorite(userId: string, productId: string): Promise<void> {
        await deleteDoc(doc(favoritesRef(userId), productId));
    },
};
