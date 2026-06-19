import { collection, doc, getDoc, getDocs, limit, orderBy, query, where, type QueryConstraint, } from "firebase/firestore";
import { db } from "./config";
import { FirestoreCollections } from "./collections";
import { firestoreDocToProduct } from "./mappers";
import type { Product } from "../../domain/models/product";
const productsRef = collection(db, FirestoreCollections.products);
function mapSnapshot(docs: {
    id: string;
    data: () => Record<string, unknown>;
}[]): Product[] {
    return docs.map((d) => firestoreDocToProduct(d.id, d.data()));
}
async function fetchProducts(constraints: QueryConstraint[]): Promise<Product[]> {
    const q = query(productsRef, ...constraints);
    const snap = await getDocs(q);
    return mapSnapshot(snap.docs);
}
function applyLimit(constraints: QueryConstraint[], limitCount?: number | null): QueryConstraint[] {
    if (limitCount != null)
        return [...constraints, limit(limitCount)];
    return constraints;
}
export const firestoreProductRemote = {
    async getAllProducts(): Promise<Product[]> {
        return fetchProducts([]);
    },
    async getProductsByCategory(category: string): Promise<Product[]> {
        return fetchProducts([where("category", "==", category)]);
    },
    async getProductsByBrand(brand: string): Promise<Product[]> {
        return fetchProducts([where("brand", "==", brand)]);
    },
    async getProductsSortedBy(field: keyof Product, descending: boolean, limitCount?: number | null): Promise<Product[]> {
        const constraints = applyLimit([orderBy(field as string, descending ? "desc" : "asc")], limitCount);
        return fetchProducts(constraints);
    },
    async getDiscountedProducts(category?: string | null, limitCount?: number | null): Promise<Product[]> {
        const base: QueryConstraint[] = [where("isDiscount", "==", true)];
        if (category)
            base.push(where("category", "==", category));
        return fetchProducts(applyLimit(base, limitCount));
    },
    async getNewProducts(category?: string | null, limitCount?: number | null): Promise<Product[]> {
        const base: QueryConstraint[] = [orderBy("date", "desc")];
        if (category)
            base.unshift(where("category", "==", category));
        return fetchProducts(applyLimit(base, limitCount));
    },
    async getBestSellingProducts(category?: string | null, limitCount?: number | null): Promise<Product[]> {
        const base: QueryConstraint[] = [orderBy("numberSale", "desc")];
        if (category)
            base.unshift(where("category", "==", category));
        return fetchProducts(applyLimit(base, limitCount));
    },
    async getMostSearchedProducts(limitCount?: number | null): Promise<Product[]> {
        return fetchProducts(applyLimit([orderBy("numSearch", "desc")], limitCount));
    },
    async getInStockProducts(): Promise<Product[]> {
        return fetchProducts([where("stock", ">", 0)]);
    },
    async getProductById(productId: string): Promise<Product | null> {
        const snap = await getDoc(doc(productsRef, productId));
        if (!snap.exists())
            return null;
        return firestoreDocToProduct(snap.id, snap.data() as Record<string, unknown>);
    },
};
