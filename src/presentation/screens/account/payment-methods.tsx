import { View, Text, Pressable, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, LoadingIndicator } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { usePaymentMethodsViewModel } from "../../viewModels/usePaymentMethodsViewModel";
import { PAYMENT_ICON_MAP, type PaymentMethod } from "../../../shared/models/payment";
export default function PaymentMethodsScreen() {
    const c = useAppTheme();
    const { state, actions } = usePaymentMethodsViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Payment Methods"/>
      {state.loading ? (<LoadingIndicator />) : (<FlatList data={state.data ?? []} keyExtractor={(item) => item.id} contentContainerStyle={{ padding: 16, gap: 10 }} renderItem={({ item }) => (<PaymentCard method={item} expanded={state.expandedId === item.id} onToggle={() => actions.toggleItem(item.id)}/>)}/>)}
    </SafeAreaView>);
}
function PaymentCard({ method, expanded, onToggle, }: {
    method: PaymentMethod;
    expanded: boolean;
    onToggle: () => void;
}) {
    const c = useAppTheme();
    return (<Pressable onPress={onToggle} className="rounded-2xl p-4" style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1 }}>
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: c.surface }}>
          <Ionicons name={PAYMENT_ICON_MAP[method.iconKey] as keyof typeof Ionicons.glyphMap} size={20} color={c.accent}/>
        </View>
        <View className="flex-1">
          <Text className="text-sm font-semibold" style={{ color: c.text }}>
            {method.title}
          </Text>
          <Text className="text-xs" style={{ color: c.textMuted }}>
            {method.description}
          </Text>
        </View>
        <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={18} color={c.textMuted}/>
      </View>
      {expanded ? (<View className="mt-3 gap-2">
          {method.details.map((d, i) => (<View key={i} className="flex-row items-center gap-2">
              <Ionicons name={PAYMENT_ICON_MAP[d.iconKey] as keyof typeof Ionicons.glyphMap} size={16} color={c.textMuted}/>
              <Text className="text-sm" style={{ color: c.textMuted }}>
                {d.text}
              </Text>
            </View>))}
        </View>) : null}
    </Pressable>);
}
