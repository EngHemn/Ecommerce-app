import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import PagerView from "react-native-pager-view";
import { TopBar, LoadingIndicator, ErrorState, EmptyState } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useArticlesViewModel } from "../../viewModels/useArticlesViewModel";
import type { Article } from "../../../shared/models/article";
export default function ArticlesScreen() {
    const c = useAppTheme();
    const { state, actions } = useArticlesViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Articles" showBack={false}/>
      {state.loading ? (<LoadingIndicator label="Loading articles…"/>) : state.error ? (<ErrorState message="Couldn't load articles" onRetry={actions.refetch}/>) : !state.data || state.data.length === 0 ? (<EmptyState icon="book-outline" title="No articles yet"/>) : (<PagerView style={{ flex: 1 }} orientation="vertical" pageMargin={16} overdrag offscreenPageLimit={1}>
          {state.data.map((article) => (<View key={article.id} collapsable={false} className="flex-1 justify-center px-4 py-4">
              <ArticleCard article={article}/>
            </View>))}
        </PagerView>)}
    </SafeAreaView>);
}
function ArticleCard({ article }: {
    article: Article;
}) {
    const c = useAppTheme();
    return (<View className="h-[400px] overflow-hidden rounded-3xl" style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1 }}>
      {article.imageUrl ? (<Image source={{ uri: article.imageUrl }} style={{ width: "100%", height: 220 }} contentFit="cover" transition={200}/>) : (<View style={{ height: 220, backgroundColor: c.surface }}/>)}
      <View className="flex-1 p-4">
        <Text className="text-lg font-extrabold" style={{ color: c.text }} numberOfLines={2}>
          {article.title}
        </Text>
        <Text className="mt-2 text-sm" style={{ color: c.textMuted }} numberOfLines={4}>
          {article.description}
        </Text>
        <View className="mt-auto gap-1">
          <Text className="text-sm" style={{ color: c.text }}>
            By {article.authorName}
          </Text>
          <View className="flex-row items-center gap-4">
            <Meta icon="time-outline" text={`${article.readingTimeMinutes} min read`}/>
            <Text className="text-xs" style={{ color: c.textMuted }}>
              {article.readablePublishDate}
            </Text>
          </View>
          <View className="mt-1 flex-row items-center gap-4">
            <Meta icon="heart-outline" text={String(article.publicReactionsCount)}/>
            <Meta icon="chatbubble-outline" text={String(article.commentsCount)}/>
          </View>
        </View>
      </View>
    </View>);
}
function Meta({ icon, text, }: {
    icon: keyof typeof Ionicons.glyphMap;
    text: string;
}) {
    const c = useAppTheme();
    return (<View className="flex-row items-center gap-1">
      <Ionicons name={icon} size={14} color={c.textMuted}/>
      <Text className="text-xs" style={{ color: c.textMuted }} numberOfLines={1}>
        {text}
      </Text>
    </View>);
}
