import AsyncStorage from "@react-native-async-storage/async-storage";
import { getSecureJson, removeSecureJson, setSecureJson } from "./chunkedSecureStore";
export const StorageKeys = {
    cart: "@techhiem/cart",
    addresses: "@techhiem/addresses",
    favorites: "@techhiem/favorites",
    orders: "@techhiem/orders",
    theme: "@techhiem/theme_preferences",
    user: "@techhiem/user",
} as const;
const SECURE_KEYS = new Set<string>([StorageKeys.orders]);
export async function readJson<T>(key: string, fallback: T): Promise<T> {
    try {
        const raw = SECURE_KEYS.has(key)
            ? await getSecureJson(key)
            : await AsyncStorage.getItem(key);
        if (raw == null)
            return fallback;
        return JSON.parse(raw) as T;
    }
    catch {
        return fallback;
    }
}
export async function writeJson<T>(key: string, value: T): Promise<void> {
    const serialized = JSON.stringify(value);
    if (SECURE_KEYS.has(key)) {
        await setSecureJson(key, serialized);
        return;
    }
    await AsyncStorage.setItem(key, serialized);
}
export async function removeKey(key: string): Promise<void> {
    if (SECURE_KEYS.has(key)) {
        await removeSecureJson(key);
        return;
    }
    await AsyncStorage.removeItem(key);
}
