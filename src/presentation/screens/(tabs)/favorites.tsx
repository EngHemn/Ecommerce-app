import { View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TopBar, ProductCard, EmptyState, } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { useFavoritesViewModel } from "../../viewModels/useFavoritesViewModel";
export default function FavoritesScreen() {
    const c = useAppTheme();
    const { state } = useFavoritesViewModel();
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Favorite" showBack={false}/>
      <FlatList data={state.favorites} keyExtractor={(item) => item.id} numColumns={2} columnWrapperStyle={{ paddingHorizontal: 16, gap: 12 }} contentContainerStyle={{
            gap: 12,
            paddingTop: 14,
            paddingBottom: 24,
            flexGrow: 1,
        }} ListEmptyComponent={<EmptyState icon="heart-outline" title="No favorites yet" subtitle="Tap the heart on any product to save it here"/>} renderItem={({ item }) => (<View className="flex-1">
            <ProductCard product={item}/>
          </View>)}/>
    </SafeAreaView>);
}
