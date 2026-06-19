import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useAppTheme } from "../theme/useAppTheme";
import { useThemeStore } from "../../presentation/store/themeStore";
import { useCartStore } from "../../presentation/store/cartStore";
export function TopBar({ title, showBack = true, showCart = true, showThemeToggle = true, }: {
    title: string;
    showBack?: boolean;
    showCart?: boolean;
    showThemeToggle?: boolean;
}) {
    const c = useAppTheme();
    const router = useRouter();
    const toggleThemeMode = useThemeStore((s) => s.toggleThemeMode);
    const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
    return (<View className="flex-row items-center justify-between px-4 py-3" style={{ backgroundColor: c.background, borderBottomColor: c.border, borderBottomWidth: 1 }}>
      <View className="w-10">
        {showBack && router.canGoBack() ? (<Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="chevron-back" size={26} color={c.text}/>
          </Pressable>) : null}
      </View>

      <Text className="flex-1 text-center text-lg font-bold" numberOfLines={1} style={{ color: c.text }}>
        {title}
      </Text>

      <View className="w-20 flex-row items-center justify-end gap-3">
        {showThemeToggle ? (<Pressable onPress={toggleThemeMode} hitSlop={8}>
            <Ionicons name={c.isDark ? "sunny-outline" : "moon-outline"} size={22} color={c.text}/>
          </Pressable>) : null}
        {showCart ? (<Pressable onPress={() => router.push("/cart")} hitSlop={8}>
            <Ionicons name="cart-outline" size={24} color={c.text}/>
            {cartCount > 0 ? (<View className="absolute -right-2 -top-2 h-5 min-w-5 items-center justify-center rounded-full px-1" style={{ backgroundColor: c.accent }}>
                <Text className="text-[10px] font-bold" style={{ color: "#1A1A1A" }}>
                  {cartCount}
                </Text>
              </View>) : null}
          </Pressable>) : null}
      </View>
    </View>);
}
