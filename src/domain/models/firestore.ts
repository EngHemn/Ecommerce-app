import type { CategoryImage } from "./category";
export interface ProductFormInput {
    id?: string;
    name: string;
    price: number;
    brand: string;
    colors: {
        name: string;
        color: string;
    }[];
    category: string;
    Bigimage: string | null;
    imageSmall?: string[] | undefined;
    discount?: number;
    details: {
        title: string;
        description: string;
    }[];
    numberFavorite: number;
    numberSale: number;
    date: unknown;
    colorsName: string[];
    isDiscount: boolean;
    bigimageUrl: string;
    numSearch: number;
    stock: number;
    iniPrice: number;
    isev: boolean;
    smallimageUrl: string[];
    isProduction: boolean;
}
export interface catagoryProps {
    name: string;
    image: CategoryImage;
    numberOfSearches: number;
    brands: string[];
    colors: {
        name: string;
        color: string;
    }[];
}
