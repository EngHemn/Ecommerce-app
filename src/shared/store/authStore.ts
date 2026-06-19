import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AUTH_STORAGE_KEY, authZustandStorage } from "../local/secureStorage";
import type { User } from "../models/user";
interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    hydrated: boolean;
    signIn: (user: User) => void;
    signOut: () => void;
    setHydrated: () => void;
}
export const useAuthStore = create<AuthState>()(persist((set) => ({
    user: null,
    isAuthenticated: false,
    hydrated: false,
    signIn: (user) => set({ user, isAuthenticated: true }),
    signOut: () => set({ user: null, isAuthenticated: false }),
    setHydrated: () => set({ hydrated: true }),
}), {
    name: AUTH_STORAGE_KEY,
    storage: authZustandStorage,
    partialize: (s) => ({ user: s.user, isAuthenticated: s.isAuthenticated }),
    onRehydrateStorage: () => (state) => state?.setHydrated(),
}));
