import { View, Text, FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, LoadingIndicator, ErrorState, EmptyState, } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useOrderHistoryViewModel } from "../../viewModels/useOrderHistoryViewModel";
import { formatPrice, formatDate } from "../../../shared/utils/format";
import { totalItemQuantity, type Order } from "../../../shared/models/order";
export default function OrderHistoryScreen() {
    const c = useAppTheme();
    const router = useRouter();
    const { state, actions } = useOrderHistoryViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="My Orders"/>
      {state.loading ? (<LoadingIndicator />) : state.error ? (<ErrorState message="Couldn't load orders" onRetry={actions.refetch}/>) : (<FlatList data={state.data ?? []} keyExtractor={(item) => item.id} contentContainerStyle={{ padding: 16, gap: 12, flexGrow: 1 }} ListEmptyComponent={<EmptyState icon="receipt-outline" title="No orders yet" subtitle="Your placed orders will appear here"/>} renderItem={({ item }) => (<OrderRow order={item} onPress={() => router.push(`/orders/${item.id}`)}/>)}/>)}
    </SafeAreaView>);
}
function OrderRow({ order, onPress, }: {
    order: Order;
    onPress: () => void;
}) {
    const c = useAppTheme();
    return (<Pressable onPress={onPress} className="rounded-2xl p-4" style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1 }}>
      <View className="flex-row items-center justify-between">
        <Text className="text-sm font-bold" style={{ color: c.text }}>
          #{order.id.slice(0, 8).toUpperCase()}
        </Text>
        <View className="rounded-full px-3 py-1" style={{ backgroundColor: c.surface }}>
          <Text className="text-xs font-semibold" style={{ color: c.textMuted }}>
            {order.status}
          </Text>
        </View>
      </View>
      <Text className="mt-1 text-xs" style={{ color: c.textMuted }}>
        {formatDate(order.createdAt)} · {totalItemQuantity(order)} item(s)
      </Text>
      <View className="mt-2 flex-row items-center justify-between">
        <Text className="text-base font-extrabold" style={{ color: c.text }}>
          {formatPrice(order.totalPrice)}
        </Text>
        <Ionicons name="chevron-forward" size={18} color={c.textMuted}/>
      </View>
    </Pressable>);
}
