import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { TopBar } from "../../../shared/components/index";
import { useAppTheme, resolveAccent } from "../../../shared/theme/useAppTheme";
import { useThemeViewModel } from "../../viewModels/useThemeViewModel";
import type { AccentColorMode, ThemeMode } from "../../../shared/models/theme";
const MODES: {
    value: ThemeMode;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
}[] = [
    { value: "LIGHT", label: "Light", icon: "sunny-outline" },
    { value: "DARK", label: "Dark", icon: "moon-outline" },
    { value: "SYSTEM", label: "System", icon: "phone-portrait-outline" },
];
const ACCENTS: {
    value: AccentColorMode;
    label: string;
}[] = [
    { value: "DEFAULT", label: "Pink" },
    { value: "GREEN", label: "Green" },
    { value: "ORANGE", label: "Orange" },
    { value: "BLUE", label: "Blue" },
    { value: "PURPLE", label: "Purple" },
    { value: "DYNAMIC", label: "Dynamic" },
];
export default function ThemeScreen() {
    const c = useAppTheme();
    const { state, actions } = useThemeViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Theme & Appearance"/>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text className="mb-3 text-base font-bold" style={{ color: c.text }}>
          Theme Mode
        </Text>
        <View className="gap-3">
          {MODES.map((m) => {
            const active = state.themeMode === m.value;
            return (<Pressable key={m.value} onPress={() => actions.setThemeMode(m.value)} className="flex-row items-center gap-3 rounded-2xl p-4" style={{
                    backgroundColor: c.card,
                    borderColor: active ? c.accent : c.border,
                    borderWidth: active ? 2 : 1,
                }}>
                <Ionicons name={m.icon} size={22} color={c.text}/>
                <Text className="flex-1 text-base" style={{ color: c.text }}>
                  {m.label}
                </Text>
                {active ? (<Ionicons name="checkmark-circle" size={22} color={c.accent}/>) : null}
              </Pressable>);
        })}
        </View>

        <Text className="mb-3 mt-6 text-base font-bold" style={{ color: c.text }}>
          Accent Color
        </Text>
        <View className="flex-row flex-wrap gap-3">
          {ACCENTS.map((a) => {
            const active = state.accentColorMode === a.value;
            const swatch = resolveAccent(a.value);
            return (<Pressable key={a.value} onPress={() => actions.setAccentColor(a.value)} className="items-center rounded-2xl p-3" style={{
                    width: "30%",
                    backgroundColor: c.card,
                    borderColor: active ? c.accent : c.border,
                    borderWidth: active ? 2 : 1,
                }}>
                <View className="h-10 w-10 rounded-full" style={{ backgroundColor: swatch }}/>
                <Text className="mt-2 text-xs font-medium" style={{ color: c.text }}>
                  {a.label}
                </Text>
              </Pressable>);
        })}
        </View>
      </ScrollView>
    </SafeAreaView>);
}
