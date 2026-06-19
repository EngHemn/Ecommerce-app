import type { Order } from "../models/order";
export interface IOrderRepository {
    saveOrder(order: Order): Promise<Order>;
    getOrders(userId: string): Promise<Order[]>;
    getOrderById(orderId: string): Promise<Order | null>;
    updateOrderStatus(orderId: string, status: string): Promise<void>;
}
