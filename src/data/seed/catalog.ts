import type { Category } from "../../domain/models/category";
import type { Product, ProductColor } from "../../domain/models/product";
const COLOR_HEX: Record<string, string> = {
    Black: "#1A1A1A",
    White: "#F5F5F5",
    Silver: "#C0C0C0",
    "Space Gray": "#4A4A4A",
    Blue: "#0056B3",
    Green: "#0C9409",
    Red: "#ED1010",
    "Rose Gold": "#E8B7B0",
    Gold: "#FFD27A",
    Purple: "#7A4FC9",
};
function color(name: string): ProductColor {
    return { name, color: COLOR_HEX[name] ?? "#9E9E9E" };
}
function img(seed: string): string {
    return `https://picsum.photos/seed/${encodeURIComponent(seed)}/600/600`;
}
let seq = 0;
const DAY = 24 * 60 * 60 * 1000;
interface SeedInput {
    name: string;
    brand: string;
    category: string;
    price: number;
    iniPrice?: number;
    colorNames: string[];
    numberSale?: number;
    numSearch?: number;
    ageDays?: number;
    stock?: number;
    details?: {
        title: string;
        description: string;
    }[];
}
function product(input: SeedInput): Product {
    seq += 1;
    const id = `p${seq}`;
    const iniPrice = input.iniPrice ?? input.price;
    const isDiscount = iniPrice > input.price;
    const discount = isDiscount
        ? Math.round(((iniPrice - input.price) / iniPrice) * 100)
        : 0;
    const colors = input.colorNames.map(color);
    return {
        id,
        name: input.name,
        price: input.price,
        brand: input.brand,
        colors,
        category: input.category,
        bigimageUrl: img(id),
        smallimageUrl: [img(`${id}-a`), img(`${id}-b`), img(`${id}-c`)],
        discount,
        details: input.details ??
            [
                { title: "Brand", description: input.brand },
                { title: "Category", description: input.category },
                { title: "Warranty", description: "1-year manufacturer warranty" },
            ],
        numberFavorite: 0,
        numberSale: input.numberSale ?? 0,
        date: Date.now() - (input.ageDays ?? 30) * DAY,
        colorsName: input.colorNames,
        isDiscount,
        numSearch: input.numSearch ?? 0,
        iniPrice,
        isev: false,
        isProduction: true,
        stock: input.stock ?? 25,
        isFavorite: false,
        isInCart: false,
    };
}
export const SEED_PRODUCTS: Product[] = [
    product({ name: "MacBook Pro 14\"", brand: "Apple", category: "Laptops", price: 1799, iniPrice: 1999, colorNames: ["Space Gray", "Silver"], numberSale: 320, numSearch: 980, ageDays: 5, stock: 12 }),
    product({ name: "Dell XPS 13", brand: "Dell", category: "Laptops", price: 1099, iniPrice: 1299, colorNames: ["Silver", "Black"], numberSale: 210, numSearch: 640, ageDays: 12, stock: 18 }),
    product({ name: "HP Spectre x360", brand: "HP", category: "Laptops", price: 1199, colorNames: ["Black", "Silver"], numberSale: 150, numSearch: 410, ageDays: 40, stock: 9 }),
    product({ name: "Lenovo ThinkPad X1", brand: "Lenovo", category: "Laptops", price: 1399, iniPrice: 1599, colorNames: ["Black"], numberSale: 180, numSearch: 380, ageDays: 25, stock: 7 }),
    product({ name: "iPhone 15 Pro", brand: "Apple", category: "Smartphones", price: 999, iniPrice: 1099, colorNames: ["Space Gray", "Silver", "Blue"], numberSale: 540, numSearch: 1500, ageDays: 3, stock: 30 }),
    product({ name: "Samsung Galaxy S24", brand: "Samsung", category: "Smartphones", price: 899, iniPrice: 999, colorNames: ["Black", "White", "Purple"], numberSale: 470, numSearch: 1320, ageDays: 8, stock: 26 }),
    product({ name: "Google Pixel 8", brand: "Google", category: "Smartphones", price: 699, colorNames: ["Black", "Green"], numberSale: 290, numSearch: 760, ageDays: 18, stock: 21 }),
    product({ name: "OnePlus 12", brand: "OnePlus", category: "Smartphones", price: 749, iniPrice: 849, colorNames: ["Black", "Green"], numberSale: 160, numSearch: 520, ageDays: 22, stock: 14 }),
    product({ name: "Sony WH-1000XM5", brand: "Sony", category: "Headphones", price: 348, iniPrice: 399, colorNames: ["Black", "Silver"], numberSale: 610, numSearch: 1100, ageDays: 10, stock: 40 }),
    product({ name: "Bose QuietComfort", brand: "Bose", category: "Headphones", price: 279, iniPrice: 329, colorNames: ["Black", "White"], numberSale: 430, numSearch: 720, ageDays: 30, stock: 33 }),
    product({ name: "AirPods Pro 2", brand: "Apple", category: "Headphones", price: 229, iniPrice: 249, colorNames: ["White"], numberSale: 720, numSearch: 1400, ageDays: 6, stock: 50 }),
    product({ name: "JBL Live 660NC", brand: "JBL", category: "Headphones", price: 149, colorNames: ["Black", "Blue"], numberSale: 240, numSearch: 360, ageDays: 35, stock: 28 }),
    product({ name: "Apple Watch Series 9", brand: "Apple", category: "Smartwatches", price: 399, iniPrice: 429, colorNames: ["Black", "Silver", "Rose Gold"], numberSale: 380, numSearch: 900, ageDays: 7, stock: 22 }),
    product({ name: "Galaxy Watch 6", brand: "Samsung", category: "Smartwatches", price: 299, iniPrice: 349, colorNames: ["Black", "Silver"], numberSale: 220, numSearch: 480, ageDays: 20, stock: 19 }),
    product({ name: "Garmin Fenix 7", brand: "Garmin", category: "Smartwatches", price: 599, colorNames: ["Black", "Silver"], numberSale: 130, numSearch: 300, ageDays: 45, stock: 8 }),
    product({ name: "Canon EOS R6", brand: "Canon", category: "Cameras", price: 2199, iniPrice: 2499, colorNames: ["Black"], numberSale: 90, numSearch: 410, ageDays: 15, stock: 6 }),
    product({ name: "Sony A7 IV", brand: "Sony", category: "Cameras", price: 2499, colorNames: ["Black"], numberSale: 110, numSearch: 520, ageDays: 28, stock: 5 }),
    product({ name: "Nikon Z6 II", brand: "Nikon", category: "Cameras", price: 1799, iniPrice: 1999, colorNames: ["Black"], numberSale: 70, numSearch: 240, ageDays: 50, stock: 4 }),
    product({ name: "Anker 737 Power Bank", brand: "Anker", category: "Accessories", price: 99, iniPrice: 129, colorNames: ["Black"], numberSale: 530, numSearch: 680, ageDays: 9, stock: 60 }),
    product({ name: "Logitech MX Master 3S", brand: "Logitech", category: "Accessories", price: 99, colorNames: ["Black", "White"], numberSale: 410, numSearch: 590, ageDays: 14, stock: 45 }),
    product({ name: "Belkin 3-in-1 Charger", brand: "Belkin", category: "Accessories", price: 119, iniPrice: 149, colorNames: ["Black", "White"], numberSale: 200, numSearch: 330, ageDays: 33, stock: 38 }),
    product({ name: "Logitech MX Keys", brand: "Logitech", category: "Accessories", price: 109, iniPrice: 129, colorNames: ["Black"], numberSale: 180, numSearch: 280, ageDays: 40, stock: 30 }),
];
function buildCategory(name: string): Category {
    const items = SEED_PRODUCTS.filter((p) => p.category === name);
    const brands = Array.from(new Set(items.map((p) => p.brand))).sort();
    const colorMap = new Map<string, ProductColor>();
    for (const p of items)
        for (const c of p.colors)
            if (!colorMap.has(c.name))
                colorMap.set(c.name, c);
    const numberOfSearches = items.reduce((s, p) => s + p.numSearch, 0);
    return {
        name,
        image: { fileName: `${name}.jpg`, link: img(`cat-${name}`) },
        numberOfSearches,
        brands,
        colors: Array.from(colorMap.values()),
    };
}
export const SEED_CATEGORIES: Category[] = [
    "Laptops",
    "Smartphones",
    "Headphones",
    "Smartwatches",
    "Cameras",
    "Accessories",
].map(buildCategory);
