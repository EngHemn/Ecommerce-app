import type { Order } from "../../domain/models/order";
import { isFirebaseConfigured } from "../firebase/config";
import { firestoreOrderRemote } from "../firebase/firestoreOrder";
import { StorageKeys, readJson, writeJson } from "../local/storage";
function uuid(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}
async function readAllLocal(): Promise<Order[]> {
    return readJson<Order[]>(StorageKeys.orders, []);
}
const localOrderRepository = {
    async saveOrder(order: Order): Promise<Order> {
        const orders = await readAllLocal();
        const withId: Order = order.id && order.id.length > 0 ? order : { ...order, id: uuid() };
        await writeJson(StorageKeys.orders, [withId, ...orders]);
        return withId;
    },
    async getOrders(userId: string): Promise<Order[]> {
        const orders = await readAllLocal();
        return orders
            .filter((o) => o.userId === userId)
            .sort((a, b) => b.createdAt - a.createdAt);
    },
    async getOrderById(orderId: string): Promise<Order | null> {
        const orders = await readAllLocal();
        return orders.find((o) => o.id === orderId) ?? null;
    },
    async updateOrderStatus(orderId: string, status: string): Promise<void> {
        const orders = await readAllLocal();
        const updated = orders.map((o) => o.id === orderId ? { ...o, status } : o);
        await writeJson(StorageKeys.orders, updated);
    },
};
export const orderRepository = isFirebaseConfigured()
    ? firestoreOrderRemote
    : localOrderRepository;
