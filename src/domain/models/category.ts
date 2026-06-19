import { z } from "zod";
import { ProductColorSchema } from "./product";
export const CategoryImageSchema = z.object({
    fileName: z.string().default(""),
    link: z.string().default(""),
});
export type CategoryImage = z.infer<typeof CategoryImageSchema>;
export const CategorySchema = z.object({
    name: z.string(),
    image: CategoryImageSchema,
    numberOfSearches: z.number().default(0),
    brands: z.array(z.string()).default([]),
    colors: z.array(ProductColorSchema).default([]),
});
export type Category = z.infer<typeof CategorySchema>;
