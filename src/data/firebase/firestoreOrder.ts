import { collection, doc, getDoc, getDocs, setDoc, updateDoc, query, where, } from "firebase/firestore";
import { db } from "./config";
import { FirestoreCollections } from "./collections";
import { firestoreDocToOrder, orderToFirestore } from "./mappers";
import type { Order } from "../../domain/models/order";
const ordersRef = collection(db, FirestoreCollections.orders);
function uuid(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}
export const firestoreOrderRemote = {
    async saveOrder(order: Order): Promise<Order> {
        const id = order.id && order.id.length > 0 ? order.id : uuid();
        const withId = { ...order, id };
        const ref = doc(ordersRef, id);
        await setDoc(ref, orderToFirestore(withId));
        return withId;
    },
    async getOrders(userId: string): Promise<Order[]> {
        const q = query(ordersRef, where("userId", "==", userId));
        const snap = await getDocs(q);
        return snap.docs
            .map((d) => firestoreDocToOrder(d.data() as Record<string, unknown>))
            .sort((a, b) => b.createdAt - a.createdAt);
    },
    async getOrderById(orderId: string): Promise<Order | null> {
        const snap = await getDoc(doc(ordersRef, orderId));
        if (!snap.exists())
            return null;
        return firestoreDocToOrder(snap.data() as Record<string, unknown>);
    },
    async updateOrderStatus(orderId: string, status: string): Promise<void> {
        await updateDoc(doc(ordersRef, orderId), { status });
    },
};
