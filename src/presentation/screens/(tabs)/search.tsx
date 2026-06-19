import { View, Text, TextInput, FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TopBar, ProductCard, CategoryCard, EmptyState, } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useSearchViewModel } from "../../viewModels/useSearchViewModel";
export default function SearchScreen() {
    const c = useAppTheme();
    const router = useRouter();
    const { state, actions } = useSearchViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Search" showBack={false}/>

      <View className="px-4 pt-3">
        <View className="flex-row items-center gap-2 rounded-2xl px-4 py-3" style={{
            backgroundColor: c.surface,
            borderColor: c.border,
            borderWidth: 1,
        }}>
          <Ionicons name="search" size={20} color={c.textMuted}/>
          <TextInput value={state.query} onChangeText={actions.setQuery} placeholder="Search products or categories" placeholderTextColor={c.textMuted} className="flex-1 text-base" style={{ color: c.text }} autoCorrect={false}/>
          {state.query.length > 0 ? (<Pressable onPress={actions.clearQuery} hitSlop={8}>
              <Ionicons name="close-circle" size={20} color={c.textMuted}/>
            </Pressable>) : null}
        </View>

        <View className="mt-3 flex-row gap-2">
          {(["Products", "Categories"] as const).map((label, i) => {
            const active = state.tab === i;
            return (<Pressable key={label} onPress={() => actions.setTab(i as 0 | 1)} className="rounded-full px-4 py-2" style={{
                    backgroundColor: active ? c.primary : c.surface,
                    borderColor: active ? c.primary : c.border,
                    borderWidth: 1,
                }}>
                <Text style={{ color: active ? c.onPrimary : c.text }} className="text-sm font-medium">
                  {label}
                </Text>
              </Pressable>);
        })}
        </View>
      </View>

      {state.query.trim().length === 0 ? (<EmptyState icon="search-outline" title="Search Tech-Hiem" subtitle="Find products and categories"/>) : state.tab === 0 ? (<FlatList data={state.filteredProducts} key="products" keyExtractor={(item) => item.id} numColumns={2} columnWrapperStyle={{ paddingHorizontal: 16, gap: 12 }} contentContainerStyle={{
                gap: 12,
                paddingTop: 14,
                paddingBottom: 24,
            }} ListEmptyComponent={<EmptyState icon="cube-outline" title="No products found"/>} renderItem={({ item }) => (<View className="flex-1">
              <ProductCard product={item}/>
            </View>)}/>) : (<FlatList data={state.filteredCategories} key="categories" keyExtractor={(item) => item.name} contentContainerStyle={{ gap: 12, padding: 16, paddingBottom: 24 }} ListEmptyComponent={<EmptyState icon="grid-outline" title="No categories found"/>} renderItem={({ item }) => (<CategoryCard category={item} onPress={() => router.push(`/products/${encodeURIComponent(item.name)}`)}/>)}/>)}
    </SafeAreaView>);
}
