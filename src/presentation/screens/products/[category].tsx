import { View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { TopBar, ProductCard, FilterSection, LoadingIndicator, ErrorState, EmptyState, } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useCatalogProductsViewModel } from "../../viewModels/useCatalogProductsViewModel";
const TITLE_MAP: Record<string, string> = {
    all: "All Products",
    new: "New Products",
    discount: "Discounted",
    sale: "Popular",
};
export default function AllProductsScreen() {
    const c = useAppTheme();
    const { category } = useLocalSearchParams<{
        category: string;
    }>();
    const key = category ? decodeURIComponent(category) : "all";
    const title = TITLE_MAP[key] ?? key;
    const { state, actions } = useCatalogProductsViewModel(key);
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title={title}/>
      {state.loading ? (<LoadingIndicator />) : state.error ? (<ErrorState message="Couldn't load products" onRetry={actions.refetch}/>) : (<FlatList data={state.visibleProducts} keyExtractor={(item) => item.id} numColumns={2} columnWrapperStyle={{ paddingHorizontal: 16, gap: 12 }} contentContainerStyle={{
                gap: 12,
                paddingBottom: 24,
                flexGrow: 1,
            }} ListHeaderComponent={<View className="py-3">
              <FilterSection brands={state.brands} colors={state.colors} selectedBrand={state.selectedBrand} selectedColor={state.selectedColor} onSelectBrand={actions.selectBrand} onSelectColor={actions.selectColor}/>
            </View>} ListEmptyComponent={<EmptyState icon="cube-outline" title="No products match"/>} renderItem={({ item }) => (<View className="flex-1">
              <ProductCard product={item}/>
            </View>)}/>)}
    </SafeAreaView>);
}
