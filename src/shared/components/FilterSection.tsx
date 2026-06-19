import { View, Text, ScrollView, Pressable } from "react-native";
import type { ProductColor } from "../models/product";
import { useAppTheme } from "../theme/useAppTheme";
export function FilterSection({ brands, colors, selectedBrand, selectedColor, onSelectBrand, onSelectColor, }: {
    brands: string[];
    colors: ProductColor[];
    selectedBrand: string | null;
    selectedColor: string | null;
    onSelectBrand: (brand: string) => void;
    onSelectColor: (colorName: string) => void;
}) {
    const c = useAppTheme();
    return (<View className="gap-3">
      {brands.length > 0 ? (<View>
          <Text className="mb-2 px-4 text-xs font-semibold uppercase" style={{ color: c.textMuted }}>
            Brand
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
            {brands.map((brand) => {
                const active = selectedBrand === brand;
                return (<Pressable key={brand} onPress={() => onSelectBrand(brand)} className="rounded-full px-4 py-2" style={{
                        backgroundColor: active ? c.accent : c.surface,
                        borderColor: active ? c.accent : c.border,
                        borderWidth: 1,
                    }}>
                  <Text style={{ color: active ? "#1A1A1A" : c.text }} className="text-sm">
                    {brand}
                  </Text>
                </Pressable>);
            })}
          </ScrollView>
        </View>) : null}

      {colors.length > 0 ? (<View>
          <Text className="mb-2 px-4 text-xs font-semibold uppercase" style={{ color: c.textMuted }}>
            Color
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}>
            {colors.map((color) => {
                const active = selectedColor === color.name;
                return (<Pressable key={color.name} onPress={() => onSelectColor(color.name)} className="items-center">
                  <View className="h-9 w-9 rounded-full" style={{
                        backgroundColor: color.color,
                        borderColor: active ? c.accent : c.border,
                        borderWidth: active ? 3 : 1,
                    }}/>
                  <Text className="mt-1 text-[10px]" style={{ color: c.textMuted }}>
                    {color.name}
                  </Text>
                </Pressable>);
            })}
          </ScrollView>
        </View>) : null}
    </View>);
}
