import { z } from "zod";
export const SERVICE_FEE = 4.0;
export const CartItemSchema = z.object({
    id: z.string().default(""),
    productId: z.string(),
    productName: z.string(),
    productImage: z.string(),
    price: z.number(),
    originalPrice: z.number().default(0),
    color: z.string(),
    quantity: z.number(),
});
export type CartItem = z.infer<typeof CartItemSchema>;
export interface CartSummary {
    itemsTotalPrice: number;
    totalSavings: number;
    serviceFee: number;
    totalPrice: number;
}
