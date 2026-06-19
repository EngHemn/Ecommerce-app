export type ThemeMode = "LIGHT" | "DARK" | "SYSTEM";
export type AccentColorMode = "DEFAULT" | "BLUE" | "GREEN" | "PURPLE" | "ORANGE" | "DYNAMIC";
export interface ThemePreferences {
    themeMode: ThemeMode;
    accentColorMode: AccentColorMode;
}
export const DEFAULT_THEME_PREFERENCES: ThemePreferences = {
    themeMode: "SYSTEM",
    accentColorMode: "DEFAULT",
};
