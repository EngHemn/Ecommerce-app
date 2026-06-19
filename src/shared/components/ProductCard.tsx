import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { Product } from "../models/product";
import { useAppTheme } from "../theme/useAppTheme";
import { useFavoritesStore } from "../../presentation/store/favoritesStore";
import { useAuthStore } from "../../presentation/store/authStore";
import { getContainer } from "../../core/di/container";
import { isFirebaseConfigured } from "../firebase/config";
import { formatPrice, discountPercentLabel } from "../utils/format";
export function ProductCard({ product, width, }: {
    product: Product;
    width?: number;
}) {
    const c = useAppTheme();
    const router = useRouter();
    const isFavorite = useFavoritesStore((s) => s.isFavorite(product.id));
    const toggleLocal = useFavoritesStore((s) => s.toggleLocal);
    const user = useAuthStore((s) => s.user);
    const handleToggleFavorite = () => {
        const nowFavorite = toggleLocal(product);
        if (user?.id && isFirebaseConfigured()) {
            const { favoriteRepository } = getContainer();
            if (nowFavorite) {
                favoriteRepository.addFavorite(user.id, product).catch(() => { });
            }
            else {
                favoriteRepository.removeFavorite(user.id, product.id).catch(() => { });
            }
        }
    };
    return (<Pressable onPress={() => router.push(`/product/${product.id}`)} className="overflow-hidden rounded-2xl" style={{ width, backgroundColor: c.card, borderColor: c.border, borderWidth: 1 }}>
      <View className="relative">
        <Image source={{ uri: product.bigimageUrl }} style={{ width: "100%", height: 150 }} contentFit="cover" transition={200}/>
        {product.isDiscount ? (<View className="absolute left-2 top-2 rounded-full px-2 py-1" style={{ backgroundColor: c.error }}>
            <Text className="text-[10px] font-bold text-white">
              {discountPercentLabel(product.discount)}
            </Text>
          </View>) : null}
        <Pressable onPress={handleToggleFavorite} hitSlop={8} className="absolute right-2 top-2 h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: "rgba(255,255,255,0.9)" }}>
          <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={18} color={isFavorite ? c.error : "#1A1A1A"}/>
        </Pressable>
      </View>

      <View className="p-3">
        <Text className="text-xs" style={{ color: c.textMuted }} numberOfLines={1}>
          {product.brand}
        </Text>
        <Text className="mt-0.5 text-sm font-semibold" style={{ color: c.text }} numberOfLines={1}>
          {product.name}
        </Text>
        <View className="mt-1 flex-row items-center gap-2">
          <Text className="text-base font-bold" style={{ color: c.text }}>
            {formatPrice(product.price)}
          </Text>
          {product.isDiscount && product.iniPrice > product.price ? (<Text className="text-xs line-through" style={{ color: c.textMuted }}>
              {formatPrice(product.iniPrice)}
            </Text>) : null}
        </View>
      </View>
    </Pressable>);
}
