import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TopBar } from "../../../shared/components/index";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { Palette } from "../../../shared/theme/colors";
import { useAccountViewModel } from "../../viewModels/useAccountViewModel";
export default function AccountScreen() {
    const c = useAppTheme();
    const router = useRouter();
    const { state, actions } = useAccountViewModel();
    const confirmLogout = () => {
        Alert.alert("Log out", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Log out",
                style: "destructive",
                onPress: async () => {
                    await actions.logout();
                    router.replace("/auth");
                },
            },
        ]);
    };
    const menu: {
        icon: keyof typeof Ionicons.glyphMap;
        label: string;
        onPress: () => void;
    }[] = [
        {
            icon: "receipt-outline",
            label: "My Orders",
            onPress: () => router.push("/orders"),
        },
        {
            icon: "person-outline",
            label: "My Details",
            onPress: () => router.push("/account/my-details"),
        },
        {
            icon: "location-outline",
            label: "Address Book",
            onPress: () => router.push("/account/address-book"),
        },
        {
            icon: "card-outline",
            label: "Payment Methods",
            onPress: () => router.push("/account/payment-methods"),
        },
        {
            icon: "color-palette-outline",
            label: "Theme & Appearance",
            onPress: () => router.push("/account/theme"),
        },
        {
            icon: "help-circle-outline",
            label: "FAQs",
            onPress: () => router.push("/account/faq"),
        },
        {
            icon: "headset-outline",
            label: "Help Center",
            onPress: () => router.push("/account/help-center"),
        },
    ];
    return (<SafeAreaView className="flex-1" edges={["top"]} style={{ backgroundColor: c.background }}>
      <TopBar title="Account" showBack={false}/>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="mx-4 mt-3 flex-row items-center gap-4 rounded-3xl p-5" style={{
            backgroundColor: c.card,
            borderColor: c.border,
            borderWidth: 1,
        }}>
          <View className="h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: Palette.accentPink }}>
            <Text className="text-2xl font-bold" style={{ color: Palette.primaryMain }}>
              {(state.user?.displayName ?? "G").charAt(0).toUpperCase()}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="text-lg font-bold" style={{ color: c.text }}>
              {state.user?.displayName ?? "Guest"}
            </Text>
            <Text className="text-sm" style={{ color: c.textMuted }}>
              {state.user?.email ?? "Not signed in"}
            </Text>
          </View>
        </View>

        <View className="mx-4 mt-5 overflow-hidden rounded-3xl" style={{
            backgroundColor: c.card,
            borderColor: c.border,
            borderWidth: 1,
        }}>
          {menu.map((item, idx) => (<Pressable key={item.label} onPress={item.onPress} className="flex-row items-center gap-4 px-5 py-4" style={{
                borderTopWidth: idx === 0 ? 0 : 1,
                borderTopColor: c.border,
            }}>
              <Ionicons name={item.icon} size={22} color={c.text}/>
              <Text className="flex-1 text-base" style={{ color: c.text }}>
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={c.textMuted}/>
            </Pressable>))}
        </View>

        <Pressable onPress={confirmLogout} className="mx-4 mt-5 flex-row items-center justify-center gap-2 rounded-2xl py-4" style={{ borderColor: c.error, borderWidth: 1 }}>
          <Ionicons name="log-out-outline" size={20} color={c.error}/>
          <Text className="text-base font-semibold" style={{ color: c.error }}>
            Log Out
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>);
}
