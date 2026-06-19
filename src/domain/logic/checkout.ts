import { z } from "zod";
import { SERVICE_FEE, type CartItem } from "../models/cart";
import type { CheckoutDraft } from "../models/address";
import type { Order } from "../models/order";
export const CheckoutDraftSchema = z.object({
    fullName: z.string().min(2, "Name is too short"),
    email: z.string().regex(/.+@.+\..+/, "Invalid email address"),
    phoneNumber: z.string().regex(/\d{8,}/, "Invalid phone number"),
    city: z.string().min(2, "City is required"),
    neighborhood: z.string().min(2, "Neighborhood is required"),
    street: z.string().min(2, "Street is required"),
    building: z.string().min(1, "Building is required"),
});
export type CheckoutValidationResult = {
    valid: true;
} | {
    valid: false;
    fieldErrors: Record<string, string>;
};
export function validateCheckoutDraft(draft: CheckoutDraft): CheckoutValidationResult {
    const result = CheckoutDraftSchema.safeParse(draft);
    if (result.success)
        return { valid: true };
    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key])
            fieldErrors[key] = issue.message;
    }
    return { valid: false, fieldErrors };
}
export function computeCheckoutTotal(cartItems: CartItem[]): number {
    const itemsSubtotal = cartItems.reduce((sum, it) => sum + it.price * it.quantity, 0);
    return itemsSubtotal + SERVICE_FEE;
}
export function buildOrderFromCheckout(draft: CheckoutDraft, cartItems: CartItem[], userId: string, totalAmount: number): Order {
    return {
        id: "",
        userId,
        items: cartItems,
        totalPrice: totalAmount,
        fullName: draft.fullName,
        phoneNumber: draft.phoneNumber,
        email: draft.email,
        city: draft.city,
        neighborhood: draft.neighborhood,
        street: draft.street,
        building: draft.building,
        paymentMethod: "Cash on Delivery",
        status: "Pending",
        createdAt: Date.now(),
    };
}
