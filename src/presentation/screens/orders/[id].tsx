import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import type { ReactNode } from "react";
import { TopBar, LoadingIndicator, ErrorState } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useOrderDetailViewModel } from "../../viewModels/useOrderDetailViewModel";
import { formatPrice, formatDate } from "../../../shared/utils/format";
export default function OrderDetailsScreen() {
    const c = useAppTheme();
    const { id } = useLocalSearchParams<{
        id: string;
    }>();
    const { state, actions } = useOrderDetailViewModel(id ?? "");
    if (state.loading) {
        return (<SafeAreaView className="flex-1" style={{ backgroundColor: c.background }}>
        <TopBar title="Order Details"/>
        <LoadingIndicator />
      </SafeAreaView>);
    }
    if (state.error || !state.data) {
        return (<SafeAreaView className="flex-1" style={{ backgroundColor: c.background }}>
        <TopBar title="Order Details"/>
        <ErrorState message="Order not found" onRetry={actions.refetch}/>
      </SafeAreaView>);
    }
    const order = state.data;
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Order Details"/>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24 }}>
        <Section title="Order">
          <Row label="Order ID" value={`#${order.id.slice(0, 8).toUpperCase()}`}/>
          <Row label="Date" value={formatDate(order.createdAt)}/>
          <Row label="Status" value={order.status}/>
          <Row label="Payment" value={order.paymentMethod}/>
        </Section>

        <Section title="Shipping Address">
          <Text className="text-sm font-semibold" style={{ color: c.text }}>
            {order.fullName}
          </Text>
          <Text className="text-sm" style={{ color: c.textMuted }}>
            {order.phoneNumber} · {order.email}
          </Text>
          <Text className="mt-1 text-sm" style={{ color: c.textMuted }}>
            {order.building}, {order.street}, {order.neighborhood},{" "}
            {order.city}
          </Text>
        </Section>

        <Section title="Items">
          {order.items.map((item) => (<View key={item.id} className="flex-row items-center gap-3 py-2">
              <Image source={{ uri: item.productImage }} style={{ width: 48, height: 48, borderRadius: 8 }} contentFit="cover"/>
              <View className="flex-1">
                <Text className="text-sm font-medium" style={{ color: c.text }} numberOfLines={1}>
                  {item.productName}
                </Text>
                <Text className="text-xs" style={{ color: c.textMuted }}>
                  {item.color} · x{item.quantity}
                </Text>
              </View>
              <Text className="text-sm font-semibold" style={{ color: c.text }}>
                {formatPrice(item.price * item.quantity)}
              </Text>
            </View>))}
          <View className="mt-2 h-px" style={{ backgroundColor: c.border }}/>
          <Row label="Total" value={formatPrice(order.totalPrice)} bold/>
        </Section>
      </ScrollView>
    </SafeAreaView>);
}
function Section({ title, children, }: {
    title: string;
    children: ReactNode;
}) {
    const c = useAppTheme();
    return (<View className="mb-4 rounded-2xl p-4" style={{
            backgroundColor: c.card,
            borderColor: c.border,
            borderWidth: 1,
        }}>
      <Text className="mb-3 text-base font-bold" style={{ color: c.text }}>
        {title}
      </Text>
      {children}
    </View>);
}
function Row({ label, value, bold, }: {
    label: string;
    value: string;
    bold?: boolean;
}) {
    const c = useAppTheme();
    return (<View className="flex-row items-center justify-between py-1">
      <Text className={bold ? "text-base font-bold" : "text-sm"} style={{ color: bold ? c.text : c.textMuted }}>
        {label}
      </Text>
      <Text className={bold ? "text-base font-bold" : "text-sm font-medium"} style={{ color: c.text }}>
        {value}
      </Text>
    </View>);
}
