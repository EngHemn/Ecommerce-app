import AsyncStorage from "@react-native-async-storage/async-storage";
export const StorageKeys = {
    cart: "@techhiem/cart",
    addresses: "@techhiem/addresses",
    favorites: "@techhiem/favorites",
    orders: "@techhiem/orders",
    theme: "@techhiem/theme_preferences",
    user: "@techhiem/user",
} as const;
export async function readJson<T>(key: string, fallback: T): Promise<T> {
    try {
        const raw = await AsyncStorage.getItem(key);
        if (raw == null)
            return fallback;
        return JSON.parse(raw) as T;
    }
    catch {
        return fallback;
    }
}
export async function writeJson<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify(value));
}
export async function removeKey(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
}
