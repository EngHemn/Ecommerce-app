import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
const CHUNK_META_SUFFIX = ".chunk_count";
const CHUNK_SIZE = 1800;
function toSecureKey(key: string): string {
    return key.replace(/[^a-zA-Z0-9._-]/g, "_");
}
function secureKey(key: string): string {
    return toSecureKey(key);
}
async function readSecureChunks(key: string): Promise<string | null> {
    const metaKey = `${secureKey(key)}${CHUNK_META_SUFFIX}`;
    const countRaw = await SecureStore.getItemAsync(metaKey);
    if (!countRaw)
        return null;
    const count = Number.parseInt(countRaw, 10);
    if (!Number.isFinite(count) || count <= 0)
        return null;
    const parts: string[] = [];
    for (let i = 0; i < count; i++) {
        const part = await SecureStore.getItemAsync(`${secureKey(key)}.${i}`);
        if (part == null)
            return null;
        parts.push(part);
    }
    return parts.join("");
}
async function writeSecureChunks(key: string, value: string): Promise<void> {
    const base = secureKey(key);
    const chunks = Math.max(1, Math.ceil(value.length / CHUNK_SIZE));
    await SecureStore.setItemAsync(`${base}${CHUNK_META_SUFFIX}`, String(chunks));
    for (let i = 0; i < chunks; i++) {
        const slice = value.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
        await SecureStore.setItemAsync(`${base}.${i}`, slice);
    }
}
async function deleteSecureChunks(key: string): Promise<void> {
    const base = secureKey(key);
    const metaKey = `${base}${CHUNK_META_SUFFIX}`;
    const countRaw = await SecureStore.getItemAsync(metaKey);
    if (countRaw) {
        const count = Number.parseInt(countRaw, 10);
        if (Number.isFinite(count) && count > 0) {
            for (let i = 0; i < count; i++) {
                await SecureStore.deleteItemAsync(`${base}.${i}`);
            }
        }
        await SecureStore.deleteItemAsync(metaKey);
    }
}
async function readLegacyAsync(key: string): Promise<string | null> {
    return AsyncStorage.getItem(key);
}
export async function getSecureJson(key: string): Promise<string | null> {
    if (Platform.OS === "web") {
        return readLegacyAsync(key);
    }
    const secure = await readSecureChunks(key);
    if (secure != null)
        return secure;
    const legacy = await readLegacyAsync(key);
    if (legacy != null) {
        await writeSecureChunks(key, legacy);
        await AsyncStorage.removeItem(key);
        return legacy;
    }
    return null;
}
export async function setSecureJson(key: string, value: string): Promise<void> {
    if (Platform.OS === "web") {
        await AsyncStorage.setItem(key, value);
        return;
    }
    await writeSecureChunks(key, value);
    await AsyncStorage.removeItem(key);
}
export async function removeSecureJson(key: string): Promise<void> {
    if (Platform.OS === "web") {
        await AsyncStorage.removeItem(key);
        return;
    }
    await deleteSecureChunks(key);
    await AsyncStorage.removeItem(key);
}
