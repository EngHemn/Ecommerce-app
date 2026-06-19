import { View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { TopBar, CategoryCard, FilterSection, LoadingIndicator, ErrorState, EmptyState, } from "../../shared/components/index";
import { useAppTheme } from "../../shared/theme/useAppTheme";
import { useCategoriesViewModel } from "../viewModels/useCategoriesViewModel";
export default function CategoriesScreen() {
    const c = useAppTheme();
    const router = useRouter();
    const { state, actions } = useCategoriesViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Categories"/>
      {state.loading ? (<LoadingIndicator />) : state.error ? (<ErrorState message="Couldn't load categories" onRetry={actions.refetch}/>) : (<FlatList data={state.visibleCategories} keyExtractor={(item) => item.name} contentContainerStyle={{
                gap: 14,
                padding: 16,
                paddingBottom: 24,
                flexGrow: 1,
            }} ListHeaderComponent={<View className="pb-2">
              <FilterSection brands={state.brands} colors={state.colors} selectedBrand={state.selectedBrand} selectedColor={state.selectedColor} onSelectBrand={actions.selectBrand} onSelectColor={actions.selectColor}/>
            </View>} ListEmptyComponent={<EmptyState icon="grid-outline" title="No categories match"/>} renderItem={({ item }) => (<CategoryCard category={item} onPress={() => router.push(`/products/${encodeURIComponent(item.name)}`)}/>)}/>)}
    </SafeAreaView>);
}
