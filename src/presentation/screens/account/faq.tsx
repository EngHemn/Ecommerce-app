import { View, Text, Pressable, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, LoadingIndicator } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useFaqViewModel } from "../../viewModels/useFaqViewModel";
import type { FAQ } from "../../../shared/models/support";
export default function FAQScreen() {
    const c = useAppTheme();
    const { state, actions } = useFaqViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="FAQs"/>
      {state.loading ? (<LoadingIndicator />) : (<FlatList data={state.data ?? []} keyExtractor={(item) => item.id} contentContainerStyle={{ padding: 16, gap: 10 }} renderItem={({ item }) => (<FaqItem faq={item} expanded={state.expandedId === item.id} onToggle={() => actions.toggleItem(item.id)}/>)}/>)}
    </SafeAreaView>);
}
function FaqItem({ faq, expanded, onToggle, }: {
    faq: FAQ;
    expanded: boolean;
    onToggle: () => void;
}) {
    const c = useAppTheme();
    return (<Pressable onPress={onToggle} className="rounded-2xl p-4" style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1 }}>
      <View className="flex-row items-center gap-3">
        <Text className="flex-1 text-sm font-semibold" style={{ color: c.text }}>
          {faq.question}
        </Text>
        <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={18} color={c.textMuted}/>
      </View>
      {expanded ? (<Text className="mt-3 text-sm leading-5" style={{ color: c.textMuted }}>
          {faq.answer}
        </Text>) : null}
    </Pressable>);
}
