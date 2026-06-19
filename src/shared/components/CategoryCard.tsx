import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import type { Category } from "../models/category";
import { useAppTheme } from "../theme/useAppTheme";
export function CategoryCard({ category, onPress, }: {
    category: Category;
    onPress: () => void;
}) {
    const c = useAppTheme();
    return (<Pressable onPress={onPress} className="overflow-hidden rounded-2xl" style={{ borderColor: c.border, borderWidth: 1 }}>
      <View className="relative">
        <Image source={{ uri: category.image.link }} style={{ width: "100%", height: 160 }} contentFit="cover" transition={200}/>
        <View className="absolute inset-0 justify-end p-4" style={{ backgroundColor: "rgba(0,0,0,0.35)" }}>
          <Text className="text-xl font-bold text-white">{category.name}</Text>
          {category.brands.length > 0 ? (<Text className="mt-1 text-xs text-white/80" numberOfLines={1}>
              {category.brands.join(" - ")}
            </Text>) : null}
        </View>
      </View>
    </Pressable>);
}
export function CategoryChip({ label, selected, onPress, }: {
    label: string;
    selected: boolean;
    onPress: () => void;
}) {
    const c = useAppTheme();
    return (<Pressable onPress={onPress} className="rounded-full px-4 py-2" style={{
            backgroundColor: selected ? c.primary : c.surface,
            borderColor: selected ? c.primary : c.border,
            borderWidth: 1,
        }}>
      <Text className="text-sm font-medium" style={{ color: selected ? c.onPrimary : c.text }}>
        {label}
      </Text>
    </Pressable>);
}
