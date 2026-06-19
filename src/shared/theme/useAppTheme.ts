import { useColorScheme } from "react-native";
import { useThemeStore } from "../../presentation/store/themeStore";
import { buildColors, resolveAccent, type ThemeColors } from "./colors";
export { resolveAccent };
export function useAppTheme(): ThemeColors {
    const themeMode = useThemeStore((s) => s.themeMode);
    const accentColorMode = useThemeStore((s) => s.accentColorMode);
    const system = useColorScheme();
    const isDark = themeMode === "DARK" || (themeMode === "SYSTEM" && system === "dark");
    return buildColors(isDark, accentColorMode);
}
