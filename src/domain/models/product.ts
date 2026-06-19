import { z } from "zod";
export const ProductColorSchema = z.object({
    name: z.string().default(""),
    color: z.string().default(""),
});
export type ProductColor = z.infer<typeof ProductColorSchema>;
export const ProductDetailSchema = z.object({
    title: z.string().default(""),
    description: z.string().default(""),
});
export type ProductDetail = z.infer<typeof ProductDetailSchema>;
export const ProductSchema = z.object({
    id: z.string().default(""),
    name: z.string().default(""),
    price: z.number().default(0),
    brand: z.string().default(""),
    colors: z.array(ProductColorSchema).default([]),
    category: z.string().default(""),
    bigimageUrl: z.string().default(""),
    smallimageUrl: z.array(z.string()).default([]),
    discount: z.number().nullable().default(0),
    details: z.array(ProductDetailSchema).default([]),
    numberFavorite: z.number().default(0),
    numberSale: z.number().default(0),
    date: z.number().default(0),
    colorsName: z.array(z.string()).default([]),
    isDiscount: z.boolean().default(false),
    numSearch: z.number().default(0),
    iniPrice: z.number().default(0),
    isev: z.boolean().default(false),
    isProduction: z.boolean().default(false),
    stock: z.number().default(0),
    isFavorite: z.boolean().default(false),
    isInCart: z.boolean().default(false),
});
export type Product = z.infer<typeof ProductSchema>;
