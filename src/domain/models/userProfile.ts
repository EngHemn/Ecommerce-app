import { z } from "zod";
export const UserProfileSchema = z.object({
    fullName: z.string(),
    email: z.string(),
    phoneNumber: z.string(),
    dateOfBirth: z.string(),
    gender: z.string(),
});
export type UserProfile = z.infer<typeof UserProfileSchema>;
