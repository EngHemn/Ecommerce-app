import type { AccentColorMode } from "../domain/models/theme";
export const Palette = {
    primaryMain: "#1A1A1A",
    secondaryMain: "#0056B3",
    success: "#0C9409",
    error: "#ED1010",
    warning: "#FFB100",
    accentPink: "#F2A7BC",
    accentGreen: "#A7D8B0",
    accentOrange: "#F4BE8A",
    accentPurple: "#C9A7F2",
    gray100: "#F5F5F5",
    gray200: "#EEEEEE",
    gray700: "#616161",
    gray800: "#424242",
};
export function resolveAccent(mode: AccentColorMode): string {
    switch (mode) {
        case "BLUE":
            return Palette.secondaryMain;
        case "GREEN":
            return Palette.accentGreen;
        case "PURPLE":
            return Palette.accentPurple;
        case "ORANGE":
            return Palette.accentOrange;
        case "DYNAMIC":
        case "DEFAULT":
        default:
            return Palette.accentPink;
    }
}
export interface ThemeColors {
    isDark: boolean;
    accent: string;
    background: string;
    surface: string;
    card: string;
    text: string;
    textMuted: string;
    border: string;
    primary: string;
    onPrimary: string;
    success: string;
    error: string;
    warning: string;
}
export function buildColors(isDark: boolean, accentMode: AccentColorMode): ThemeColors {
    const accent = resolveAccent(accentMode);
    if (isDark) {
        return {
            isDark,
            accent,
            background: "#121212",
            surface: "#1E1E1E",
            card: "#1E1E1E",
            text: "#F5F5F5",
            textMuted: "#BDBDBD",
            border: "#2A2A2A",
            primary: "#F5F5F5",
            onPrimary: "#1A1A1A",
            success: Palette.success,
            error: Palette.error,
            warning: Palette.warning,
        };
    }
    return {
        isDark,
        accent,
        background: "#FFFFFF",
        surface: Palette.gray100,
        card: "#FFFFFF",
        text: Palette.primaryMain,
        textMuted: Palette.gray700,
        border: Palette.gray200,
        primary: Palette.primaryMain,
        onPrimary: "#FFFFFF",
        success: Palette.success,
        error: Palette.error,
        warning: Palette.warning,
    };
}
