import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { createJSONStorage, type StateStorage } from "zustand/middleware";
export const AUTH_STORAGE_KEY = "techhiem.auth.user";
const LEGACY_AUTH_STORAGE_KEY = "@techhiem/user";
function toSecureKey(key: string): string {
    return key.replace(/[^a-zA-Z0-9._-]/g, "_");
}
export type TokenStorage = {
    getItem: (key: string) => Promise<string | null>;
    setItem: (key: string, value: string) => Promise<void>;
    removeItem: (key: string) => Promise<void>;
};
const asyncStorage: TokenStorage = {
    getItem: (key) => AsyncStorage.getItem(key),
    setItem: (key, value) => AsyncStorage.setItem(key, value),
    removeItem: (key) => AsyncStorage.removeItem(key),
};
const secureStorage: TokenStorage = {
    getItem: (key) => SecureStore.getItemAsync(toSecureKey(key)),
    setItem: (key, value) => SecureStore.setItemAsync(toSecureKey(key), value),
    removeItem: (key) => SecureStore.deleteItemAsync(toSecureKey(key)),
};
const nativeTokenStorage: TokenStorage = {
    getItem: async (key) => {
        const value = await secureStorage.getItem(key);
        if (value)
            return value;
        const legacy = await asyncStorage.getItem(key);
        if (legacy) {
            await secureStorage.setItem(key, legacy);
            await asyncStorage.removeItem(key);
            return legacy;
        }
        return null;
    },
    setItem: (key, value) => secureStorage.setItem(key, value),
    removeItem: async (key) => {
        await secureStorage.removeItem(key);
        await asyncStorage.removeItem(key);
    },
};
export const tokenStorage: TokenStorage = Platform.OS === "web" ? asyncStorage : nativeTokenStorage;
const authStateStorage: StateStorage = {
    getItem: async (name) => {
        const value = await tokenStorage.getItem(name);
        if (value)
            return value;
        if (name !== AUTH_STORAGE_KEY)
            return null;
        const legacy = await asyncStorage.getItem(LEGACY_AUTH_STORAGE_KEY);
        if (!legacy)
            return null;
        await tokenStorage.setItem(name, legacy);
        await asyncStorage.removeItem(LEGACY_AUTH_STORAGE_KEY);
        return legacy;
    },
    setItem: (name, value) => tokenStorage.setItem(name, value),
    removeItem: (name) => tokenStorage.removeItem(name),
};
export const authZustandStorage = createJSONStorage(() => authStateStorage);
