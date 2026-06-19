import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, LoadingIndicator, ErrorState } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useProductDetailViewModel } from "../../viewModels/useProductDetailViewModel";
import { formatPrice, discountPercentLabel } from "../../../shared/utils/format";
export default function ProductDetailScreen() {
    const c = useAppTheme();
    const { id } = useLocalSearchParams<{
        id: string;
    }>();
    const { state, actions } = useProductDetailViewModel(id ?? "");
    if (state.loading) {
        return (<SafeAreaView className="flex-1" style={{ backgroundColor: c.background }}>
        <TopBar title="Product"/>
        <LoadingIndicator />
      </SafeAreaView>);
    }
    if (state.error || !state.data) {
        return (<SafeAreaView className="flex-1" style={{ backgroundColor: c.background }}>
        <TopBar title="Product"/>
        <ErrorState message="Product not found" onRetry={actions.refetch}/>
      </SafeAreaView>);
    }
    const product = state.data;
    const colorName = state.selectedColor?.name ?? "";
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title={product.brand}/>
      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View className="relative">
          <Image source={{ uri: product.bigimageUrl }} style={{ width: "100%", height: 340 }} contentFit="cover" transition={200}/>
          {product.isDiscount ? (<View className="absolute left-4 top-4 rounded-full px-3 py-1.5" style={{ backgroundColor: c.error }}>
              <Text className="text-xs font-bold text-white">
                {discountPercentLabel(product.discount)}
              </Text>
            </View>) : null}
          <Pressable onPress={actions.toggleFavorite} className="absolute right-4 top-4 h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.9)" }}>
            <Ionicons name={state.isFavorite ? "heart" : "heart-outline"} size={22} color={state.isFavorite ? c.error : "#1A1A1A"}/>
          </Pressable>
        </View>

        {product.smallimageUrl.length > 0 ? (<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 10 }}>
            {product.smallimageUrl.map((uri, i) => (<Image key={i} source={{ uri }} style={{ width: 64, height: 64, borderRadius: 12 }} contentFit="cover"/>))}
          </ScrollView>) : null}

        <View className="px-4">
          <Text className="text-2xl font-extrabold" style={{ color: c.text }}>
            {product.name}
          </Text>
          <View className="mt-2 flex-row items-center gap-3">
            <Text className="text-2xl font-bold" style={{ color: c.text }}>
              {formatPrice(product.price)}
            </Text>
            {product.isDiscount && product.iniPrice > product.price ? (<Text className="text-base line-through" style={{ color: c.textMuted }}>
                {formatPrice(product.iniPrice)}
              </Text>) : null}
          </View>

          <Text className="mt-1 text-sm" style={{ color: product.stock > 0 ? c.success : c.error }}>
            {product.stock > 0
            ? `In stock (${product.stock})`
            : "Out of stock"}
          </Text>

          {product.colors.length > 0 ? (<View className="mt-5">
              <Text className="mb-2 text-sm font-semibold" style={{ color: c.text }}>
                Color: {colorName}
              </Text>
              <View className="flex-row gap-3">
                {product.colors.map((color) => {
                const active = colorName === color.name;
                return (<Pressable key={color.name} onPress={() => actions.selectColor(color)}>
                      <View className="h-10 w-10 rounded-full" style={{
                        backgroundColor: color.color,
                        borderColor: active ? c.accent : c.border,
                        borderWidth: active ? 3 : 1,
                    }}/>
                    </Pressable>);
            })}
              </View>
            </View>) : null}

          {product.details.length > 0 ? (<View className="mt-6">
              <Text className="mb-2 text-base font-bold" style={{ color: c.text }}>
                Details
              </Text>
              {product.details.map((d, i) => (<View key={i} className="flex-row justify-between py-2" style={{
                    borderBottomColor: c.border,
                    borderBottomWidth: 1,
                }}>
                  <Text className="text-sm" style={{ color: c.textMuted }}>
                    {d.title}
                  </Text>
                  <Text className="text-sm font-medium" style={{ color: c.text }}>
                    {d.description}
                  </Text>
                </View>))}
            </View>) : null}
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 flex-row items-center gap-3 px-4 py-4" style={{
            backgroundColor: c.card,
            borderTopColor: c.border,
            borderTopWidth: 1,
        }}>
        {state.quantityInCart === 0 ? (<Pressable onPress={actions.addToCart} className="flex-1 flex-row items-center justify-center gap-2 rounded-2xl py-4" style={{ backgroundColor: c.primary }}>
            <Ionicons name="cart-outline" size={20} color={c.onPrimary}/>
            <Text className="text-base font-bold" style={{ color: c.onPrimary }}>
              Add to Cart
            </Text>
          </Pressable>) : (<View className="flex-1 flex-row items-center justify-between rounded-2xl px-4 py-3" style={{ backgroundColor: c.surface }}>
            <Pressable onPress={actions.decrementCart} className="h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: c.card }}>
              <Ionicons name="remove" size={20} color={c.text}/>
            </Pressable>
            <Text className="text-lg font-bold" style={{ color: c.text }}>
              {state.quantityInCart}
            </Text>
            <Pressable onPress={actions.incrementCart} className="h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: c.card }}>
              <Ionicons name="add" size={20} color={c.text}/>
            </Pressable>
          </View>)}
      </View>
    </SafeAreaView>);
}
