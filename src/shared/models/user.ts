import { z } from "zod";
export const UserSchema = z.object({
    id: z.string(),
    email: z.string().nullable(),
    displayName: z.string().nullable(),
    photoUrl: z.string().nullable(),
});
export type User = z.infer<typeof UserSchema>;
