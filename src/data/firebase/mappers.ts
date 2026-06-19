import { Timestamp } from "firebase/firestore";
import type { ProductFormInput, catagoryProps } from "../../domain/models/firestore";
import type { Product } from "../../domain/models/product";
import type { Category } from "../../domain/models/category";
import type { Order } from "../../domain/models/order";
import type { CartItem } from "../../domain/models/cart";
function toEpochMillis(value: unknown): number {
    if (value == null)
        return 0;
    if (typeof value === "number")
        return value;
    if (value instanceof Timestamp)
        return value.toMillis();
    if (value instanceof Date)
        return value.getTime();
    if (typeof value === "object" && value !== null && "seconds" in value) {
        const ts = value as {
            seconds: number;
            nanoseconds?: number;
        };
        return ts.seconds * 1000 + (ts.nanoseconds ?? 0) / 1000000;
    }
    return 0;
}
export function toProductFormInput(id: string, data: Record<string, unknown>): ProductFormInput {
    const bigimageUrl = (data.bigimageUrl as string) ??
        (data.Bigimage as string | null) ??
        "";
    const smallimageUrl = (data.smallimageUrl as string[] | undefined) ??
        (data.imageSmall as string[] | undefined) ??
        [];
    return {
        id,
        name: (data.name as string) ?? "",
        price: Number(data.price ?? 0),
        brand: (data.brand as string) ?? "",
        colors: (data.colors as ProductFormInput["colors"]) ?? [],
        category: (data.category as string) ?? "",
        Bigimage: (data.Bigimage as string | null) ?? (bigimageUrl || null),
        imageSmall: smallimageUrl,
        discount: data.discount != null ? Number(data.discount) : undefined,
        details: (data.details as ProductFormInput["details"]) ?? [],
        numberFavorite: Number(data.numberFavorite ?? 0),
        numberSale: Number(data.numberSale ?? 0),
        date: data.date,
        colorsName: (data.colorsName as string[]) ?? [],
        isDiscount: Boolean(data.isDiscount),
        bigimageUrl,
        numSearch: Number(data.numSearch ?? 0),
        stock: Number(data.stock ?? 0),
        iniPrice: Number(data.iniPrice ?? 0),
        isev: Boolean(data.isev),
        smallimageUrl,
        isProduction: Boolean(data.isProduction),
    };
}
export function productFormToDomain(input: ProductFormInput): Product {
    return {
        id: input.id ?? "",
        name: input.name,
        price: input.price,
        brand: input.brand,
        colors: input.colors,
        category: input.category,
        bigimageUrl: input.bigimageUrl || input.Bigimage || "",
        smallimageUrl: input.smallimageUrl.length ? input.smallimageUrl : (input.imageSmall ?? []),
        discount: input.discount ?? 0,
        details: input.details,
        numberFavorite: input.numberFavorite,
        numberSale: input.numberSale,
        date: toEpochMillis(input.date),
        colorsName: input.colorsName,
        isDiscount: input.isDiscount,
        numSearch: input.numSearch,
        iniPrice: input.iniPrice,
        isev: input.isev,
        isProduction: input.isProduction,
        stock: input.stock,
        isFavorite: false,
        isInCart: false,
    };
}
export function productToFirestore(product: Product): Record<string, unknown> {
    return {
        id: product.id,
        name: product.name,
        price: product.price,
        brand: product.brand,
        colors: product.colors.map((c) => ({ name: c.name, color: c.color })),
        category: product.category,
        bigimageUrl: product.bigimageUrl,
        Bigimage: product.bigimageUrl || null,
        smallimageUrl: product.smallimageUrl,
        imageSmall: product.smallimageUrl,
        discount: product.discount,
        details: product.details.map((d) => ({ title: d.title, description: d.description })),
        numberFavorite: product.numberFavorite,
        numberSale: product.numberSale,
        date: product.date,
        colorsName: product.colorsName,
        isDiscount: product.isDiscount,
        numSearch: product.numSearch,
        stock: product.stock,
        iniPrice: product.iniPrice,
        isev: product.isev,
        isProduction: product.isProduction,
    };
}
export function firestoreDocToProduct(id: string, data: Record<string, unknown>): Product {
    return productFormToDomain(toProductFormInput(id, data));
}
export function categoryPropsToDomain(input: catagoryProps): Category {
    return {
        name: input.name,
        image: {
            fileName: input.image?.fileName ?? "",
            link: input.image?.link ?? "",
        },
        numberOfSearches: input.numberOfSearches,
        brands: input.brands,
        colors: input.colors,
    };
}
export function firestoreDocToCategory(data: Record<string, unknown>): Category {
    const image = (data.image as catagoryProps["image"]) ?? { fileName: "", link: "" };
    return categoryPropsToDomain({
        name: (data.name as string) ?? "",
        image,
        numberOfSearches: Number(data.numberOfSearches ?? 0),
        brands: (data.brands as string[]) ?? [],
        colors: (data.colors as catagoryProps["colors"]) ?? [],
    });
}
export function orderToFirestore(order: Order): Record<string, unknown> {
    return {
        id: order.id,
        userId: order.userId,
        items: order.items.map(cartItemToFirestore),
        totalPrice: order.totalPrice,
        fullName: order.fullName,
        phoneNumber: order.phoneNumber,
        email: order.email,
        city: order.city,
        neighborhood: order.neighborhood,
        street: order.street,
        building: order.building,
        paymentMethod: order.paymentMethod,
        status: order.status,
        createdAt: order.createdAt,
    };
}
function cartItemToFirestore(item: CartItem): Record<string, unknown> {
    return {
        id: item.id,
        productId: item.productId,
        productName: item.productName,
        productImage: item.productImage,
        price: item.price,
        originalPrice: item.originalPrice,
        color: item.color,
        quantity: item.quantity,
    };
}
export function firestoreDocToOrder(data: Record<string, unknown>): Order {
    const items = ((data.items as Record<string, unknown>[]) ?? []).map((item) => ({
        id: (item.id as string) ?? "",
        productId: (item.productId as string) ?? "",
        productName: (item.productName as string) ?? "",
        productImage: (item.productImage as string) ?? "",
        price: Number(item.price ?? 0),
        originalPrice: Number(item.originalPrice ?? 0),
        color: (item.color as string) ?? "",
        quantity: Number(item.quantity ?? 0),
    }));
    return {
        id: (data.id as string) ?? "",
        userId: (data.userId as string) ?? "",
        items,
        totalPrice: Number(data.totalPrice ?? 0),
        fullName: (data.fullName as string) ?? "",
        phoneNumber: (data.phoneNumber as string) ?? "",
        email: (data.email as string) ?? "",
        city: (data.city as string) ?? "",
        neighborhood: (data.neighborhood as string) ?? "",
        street: (data.street as string) ?? "",
        building: (data.building as string) ?? "",
        paymentMethod: (data.paymentMethod as string) ?? "Cash on Delivery",
        status: (data.status as string) ?? "Pending",
        createdAt: Number(data.createdAt ?? Date.now()),
    };
}
