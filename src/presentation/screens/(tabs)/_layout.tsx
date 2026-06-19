import TopTabs from "expo-router/js-top-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
export default function TabsLayout() {
    const c = useAppTheme();
    return (<TopTabs tabBarPosition="bottom" screenOptions={{
            swipeEnabled: true,
            tabBarShowIcon: true,
            tabBarActiveTintColor: c.accent,
            tabBarInactiveTintColor: c.textMuted,
            tabBarStyle: {
                backgroundColor: c.card,
                borderTopColor: c.border,
                borderTopWidth: 1,
                height: 60,
                paddingBottom: 8,
                paddingTop: 6,
            },
            tabBarLabelStyle: { fontSize: 11, textTransform: "none" },
            tabBarIndicatorStyle: { height: 0 },
        }}>
      <TopTabs.Screen name="index" options={{
            title: "Home",
            tabBarIcon: ({ color }: {
                color: string;
            }) => (<Ionicons name="home" size={24} color={color}/>),
        }}/>
      <TopTabs.Screen name="articles" options={{
            title: "Articles",
            tabBarIcon: ({ color }: {
                color: string;
            }) => (<Ionicons name="book" size={24} color={color}/>),
        }}/>
      <TopTabs.Screen name="search" options={{
            title: "Search",
            tabBarIcon: ({ color }: {
                color: string;
            }) => (<Ionicons name="search" size={24} color={color}/>),
        }}/>
      <TopTabs.Screen name="favorites" options={{
            title: "Favorite",
            tabBarIcon: ({ color }: {
                color: string;
            }) => (<Ionicons name="heart" size={24} color={color}/>),
        }}/>
      <TopTabs.Screen name="account" options={{
            title: "Account",
            tabBarIcon: ({ color }: {
                color: string;
            }) => (<Ionicons name="person" size={24} color={color}/>),
        }}/>
    </TopTabs>);
}
