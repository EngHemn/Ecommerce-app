import { View, Text, Pressable, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, LoadingIndicator } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useHelpCenterViewModel } from "../../viewModels/useHelpCenterViewModel";
import { HELP_ICON_MAP, type HelpTopic } from "../../../shared/models/support";
export default function HelpCenterScreen() {
    const c = useAppTheme();
    const { state, actions } = useHelpCenterViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Help Center"/>
      {state.loading ? (<LoadingIndicator />) : (<FlatList data={state.data ?? []} keyExtractor={(item) => item.id} contentContainerStyle={{ padding: 16, gap: 10 }} renderItem={({ item }) => (<HelpCard topic={item} expanded={state.expandedId === item.id} onToggle={() => actions.toggleItem(item.id)}/>)}/>)}
    </SafeAreaView>);
}
function HelpCard({ topic, expanded, onToggle, }: {
    topic: HelpTopic;
    expanded: boolean;
    onToggle: () => void;
}) {
    const c = useAppTheme();
    return (<Pressable onPress={onToggle} className="rounded-2xl p-4" style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1 }}>
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: c.surface }}>
          <Ionicons name={HELP_ICON_MAP[topic.iconKey] as keyof typeof Ionicons.glyphMap} size={20} color={c.accent}/>
        </View>
        <View className="flex-1">
          <Text className="text-sm font-semibold" style={{ color: c.text }}>
            {topic.title}
          </Text>
          <Text className="text-xs" style={{ color: c.textMuted }} numberOfLines={expanded ? undefined : 1}>
            {topic.description}
          </Text>
        </View>
        <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={18} color={c.textMuted}/>
      </View>
      {expanded ? (<Text className="mt-3 text-sm leading-5" style={{ color: c.textMuted }}>
          {topic.details}
        </Text>) : null}
    </Pressable>);
}
