import { create } from "zustand";
import { persist } from "zustand/middleware";
import { zustandStorage } from "./persist";
import type { AccentColorMode, ThemeMode, ThemePreferences } from "../../domain/models/theme";
import { DEFAULT_THEME_PREFERENCES } from "../../domain/models/theme";

interface ThemeState extends ThemePreferences {
    hydrated: boolean;
    setHydrated: () => void;
    setThemeMode: (themeMode: ThemeMode) => void;
    setAccentColor: (accentColorMode: AccentColorMode) => void;
    toggleThemeMode: () => void;
}

export const useThemeStore = create<ThemeState>()(persist((set, get) => ({
    ...DEFAULT_THEME_PREFERENCES,
    hydrated: false,
    setHydrated: () => set({ hydrated: true }),
    setThemeMode: (themeMode) => set({ themeMode }),
    setAccentColor: (accentColorMode) => set({ accentColorMode }),
    toggleThemeMode: () => set({ themeMode: get().themeMode === "DARK" ? "LIGHT" : "DARK" }),
}), {
    name: "@techhiem/theme_preferences",
    storage: zustandStorage,
    partialize: (s) => ({
        themeMode: s.themeMode,
        accentColorMode: s.accentColorMode,
    }),
    onRehydrateStorage: () => (state) => state?.setHydrated(),
}));
