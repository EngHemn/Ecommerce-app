import { useThemeStore } from "../store/index";
import type { ThemeMode, AccentColorMode } from "../../domain/models/theme";
export type ThemeViewState = {
    readonly themeMode: ThemeMode;
    readonly accentColorMode: AccentColorMode;
};
export type ThemeViewModelActions = {
    readonly setThemeMode: (mode: ThemeMode) => void;
    readonly setAccentColor: (mode: AccentColorMode) => void;
};
export function useThemeViewModel(): {
    state: ThemeViewState;
    actions: ThemeViewModelActions;
} {
    const themeMode = useThemeStore((s) => s.themeMode);
    const accentColorMode = useThemeStore((s) => s.accentColorMode);
    const setThemeMode = useThemeStore((s) => s.setThemeMode);
    const setAccentColor = useThemeStore((s) => s.setAccentColor);
    return {
        state: { themeMode, accentColorMode },
        actions: { setThemeMode, setAccentColor },
    };
}
