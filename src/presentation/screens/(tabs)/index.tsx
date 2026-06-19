import { View, Text, ScrollView, FlatList, RefreshControl, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { TopBar, ProductCard, CategoryChip, SectionHeader, LoadingIndicator, ErrorState } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { Palette } from "../../../shared/theme/colors";
import { useHomeViewModel } from "../../viewModels/useHomeViewModel";
import type { Product } from "../../../shared/models/product";
export default function HomeScreen() {
    const c = useAppTheme();
    const router = useRouter();
    const { state, actions } = useHomeViewModel();
    if (state.feed.loading && !state.feed.data) {
        return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
        <TopBar title="Tech-Hiem" showBack={false}/>
        <LoadingIndicator label="Loading products…"/>
      </SafeAreaView>);
    }
    if (state.feed.error) {
        return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
        <TopBar title="Tech-Hiem" showBack={false}/>
        <ErrorState message="Couldn't load the store" onRetry={actions.refetch}/>
      </SafeAreaView>);
    }
    const feed = state.feed.data;
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Tech-Hiem" showBack={false}/>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }} refreshControl={<RefreshControl refreshing={state.feed.isRefetching} onRefresh={actions.refetch} tintColor={c.accent}/>}>
        <View className="mx-4 mt-3 overflow-hidden rounded-3xl p-5" style={{ backgroundColor: Palette.primaryMain }}>
          <Text className="text-xs font-semibold text-white/70">
            NEW ARRIVALS
          </Text>
          <Text className="mt-1 text-2xl font-extrabold text-white">
            Shop the latest tech
          </Text>
          <Text className="mt-1 text-sm text-white/70">
            Up to 25% off selected items
          </Text>
          <Pressable onPress={() => router.push("/products/new")} className="mt-4 self-start rounded-full px-5 py-2" style={{ backgroundColor: Palette.accentPink }}>
            <Text className="text-sm font-bold" style={{ color: Palette.primaryMain }}>
              Shop Now
            </Text>
          </Pressable>
        </View>

        {feed && feed.categories.length > 0 ? (<View className="mt-5">
            <SectionHeader title="Categories" onViewAll={() => router.push("/categories")}/>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{
                paddingHorizontal: 16,
                gap: 8,
                paddingTop: 12,
            }}>
              {feed.categories.map((cat) => (<CategoryChip key={cat.name} label={cat.name} selected={false} onPress={() => router.push(`/products/${encodeURIComponent(cat.name)}`)}/>))}
            </ScrollView>
          </View>) : null}

        {feed ? (<>
            <ProductRow title="New Products" products={actions.decorate(feed.newProducts)} onViewAll={() => router.push("/products/new")}/>
            <ProductRow title="Discounted" products={actions.decorate(feed.discountedProducts)} onViewAll={() => router.push("/products/discount")}/>
            <ProductRow title="Popular" products={actions.decorate(feed.bestSellingProducts)} onViewAll={() => router.push("/products/sale")}/>
          </>) : null}
      </ScrollView>
    </SafeAreaView>);
}
function ProductRow({ title, products, onViewAll, }: {
    title: string;
    products: Product[];
    onViewAll: () => void;
}) {
    if (products.length === 0)
        return null;
    return (<View className="mt-6">
      <SectionHeader title={title} onViewAll={onViewAll}/>
      <FlatList horizontal data={products} keyExtractor={(item) => item.id} showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 12, paddingTop: 12 }} renderItem={({ item }) => <ProductCard product={item} width={160}/>}/>
    </View>);
}
