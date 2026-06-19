import { z } from "zod";
export const AddressSchema = z.object({
    id: z.string().default(""),
    label: z.string(),
    fullName: z.string(),
    phoneNumber: z.string(),
    email: z.string(),
    city: z.string(),
    neighborhood: z.string(),
    street: z.string(),
    building: z.string(),
    isDefault: z.boolean().default(false),
});
export type Address = z.infer<typeof AddressSchema>;
export interface CheckoutDraft {
    fullName: string;
    phoneNumber: string;
    email: string;
    city: string;
    neighborhood: string;
    street: string;
    building: string;
}
