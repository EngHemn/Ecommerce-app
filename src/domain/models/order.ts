import { z } from "zod";
import { CartItemSchema, type CartItem } from "./cart";
export const OrderStatus = {
    PENDING: "Pending",
    RECEIVED: "RECEIVED",
    NOT_RECEIVED: "NOT_RECEIVED",
} as const;
export const OrderSchema = z.object({
    id: z.string().default(""),
    userId: z.string(),
    items: z.array(CartItemSchema),
    totalPrice: z.number(),
    fullName: z.string(),
    phoneNumber: z.string(),
    email: z.string(),
    city: z.string(),
    neighborhood: z.string(),
    street: z.string(),
    building: z.string(),
    paymentMethod: z.string().default("Cash on Delivery"),
    status: z.string().default(OrderStatus.PENDING),
    createdAt: z.number().default(() => Date.now()),
});
export type Order = z.infer<typeof OrderSchema>;
export function totalItemQuantity(order: Order): number {
    return order.items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);
}
