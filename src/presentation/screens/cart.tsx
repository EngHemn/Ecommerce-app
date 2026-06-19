import { View, Text, FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, EmptyState } from "../../shared/components/index";
import { useAppTheme } from "../../shared/theme/useAppTheme";
import { useCartViewModel } from "../viewModels/useCartViewModel";
import { formatPrice } from "../../shared/utils/format";
import type { CartItem } from "../../shared/models/cart";
export default function CartScreen() {
    const c = useAppTheme();
    const router = useRouter();
    const { state, actions } = useCartViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Cart" showCart={false}/>
      {state.isEmpty ? (<EmptyState icon="cart-outline" title="Your cart is empty" subtitle="Add products to get started"/>) : (<>
          <FlatList data={state.items} keyExtractor={(item) => item.id} contentContainerStyle={{ padding: 16, gap: 12 }} renderItem={({ item }) => (<CartRow item={item} actions={actions}/>)}/>

          <View className="px-4 pb-6 pt-4" style={{
                backgroundColor: c.card,
                borderTopColor: c.border,
                borderTopWidth: 1,
            }}>
            <SummaryLine label="Items total" value={formatPrice(state.summary.itemsTotalPrice)} muted/>
            {state.summary.totalSavings > 0 ? (<SummaryLine label="Savings" value={`- ${formatPrice(state.summary.totalSavings)}`} highlight/>) : null}
            <SummaryLine label="Service fee" value={formatPrice(state.summary.serviceFee)} muted/>
            <View className="my-2 h-px" style={{ backgroundColor: c.border }}/>
            <SummaryLine label="Total" value={formatPrice(state.summary.totalPrice)} bold/>
            <Pressable onPress={() => router.push("/checkout")} className="mt-4 items-center rounded-2xl py-4" style={{ backgroundColor: c.primary }}>
              <Text className="text-base font-bold" style={{ color: c.onPrimary }}>
                Proceed to Checkout
              </Text>
            </Pressable>
          </View>
        </>)}
    </SafeAreaView>);
}
function CartRow({ item, actions, }: {
    item: CartItem;
    actions: ReturnType<typeof useCartViewModel>["actions"];
}) {
    const c = useAppTheme();
    return (<View className="flex-row gap-3 rounded-2xl p-3" style={{
            backgroundColor: c.card,
            borderColor: c.border,
            borderWidth: 1,
        }}>
      <Image source={{ uri: item.productImage }} style={{ width: 72, height: 72, borderRadius: 12 }} contentFit="cover"/>
      <View className="flex-1">
        <Text className="text-sm font-semibold" style={{ color: c.text }} numberOfLines={1}>
          {item.productName}
        </Text>
        <Text className="text-xs" style={{ color: c.textMuted }}>
          {item.color}
        </Text>
        <Text className="mt-1 text-base font-bold" style={{ color: c.text }}>
          {formatPrice(item.price)}
        </Text>
      </View>
      <View className="items-end justify-between">
        <Pressable onPress={() => actions.remove(item.productId, item.color)} hitSlop={8}>
          <Ionicons name="trash-outline" size={20} color={c.error}/>
        </Pressable>
        <View className="flex-row items-center gap-3">
          <Pressable onPress={() => actions.decrement(item.productId, item.color)} className="h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: c.surface }}>
            <Ionicons name="remove" size={16} color={c.text}/>
          </Pressable>
          <Text className="text-base font-bold" style={{ color: c.text }}>
            {item.quantity}
          </Text>
          <Pressable onPress={() => actions.increment(item.productId, item.color)} className="h-8 w-8 items-center justify-center rounded-full" style={{ backgroundColor: c.surface }}>
            <Ionicons name="add" size={16} color={c.text}/>
          </Pressable>
        </View>
      </View>
    </View>);
}
function SummaryLine({ label, value, muted, bold, highlight, }: {
    label: string;
    value: string;
    muted?: boolean;
    bold?: boolean;
    highlight?: boolean;
}) {
    const c = useAppTheme();
    return (<View className="flex-row items-center justify-between py-1">
      <Text className={bold ? "text-base font-bold" : "text-sm"} style={{ color: muted ? c.textMuted : c.text }}>
        {label}
      </Text>
      <Text className={bold ? "text-base font-bold" : "text-sm font-medium"} style={{
            color: highlight ? c.success : muted ? c.textMuted : c.text,
        }}>
        {value}
      </Text>
    </View>);
}
