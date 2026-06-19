import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown, ZoomIn } from "react-native-reanimated";
import { useAppTheme } from "../../shared/theme/useAppTheme";
export default function OrderSuccessScreen() {
    const c = useAppTheme();
    const router = useRouter();
    return (<SafeAreaView className="flex-1 items-center justify-center px-8" style={{ backgroundColor: c.background }}>
      <Animated.View entering={ZoomIn.duration(400)}>
        <View className="h-28 w-28 items-center justify-center rounded-full" style={{ backgroundColor: c.success }}>
          <Ionicons name="checkmark" size={64} color="#FFFFFF"/>
        </View>
      </Animated.View>

      <Animated.Text entering={FadeInDown.delay(200)} className="mt-8 text-2xl font-extrabold" style={{ color: c.text }}>
        Order Confirmed!
      </Animated.Text>
      <Animated.Text entering={FadeInDown.delay(300)} className="mt-2 text-center text-sm" style={{ color: c.textMuted }}>
        Thank you for your purchase. Your order has been placed and you'll
        receive an update soon.
      </Animated.Text>

      <Animated.View entering={FadeInDown.delay(400)} className="mt-10 w-full gap-3">
        <Pressable onPress={() => router.replace("/orders")} className="items-center rounded-2xl py-4" style={{ backgroundColor: c.primary }}>
          <Text className="text-base font-bold" style={{ color: c.onPrimary }}>
            View My Orders
          </Text>
        </Pressable>
        <Pressable onPress={() => router.replace("/(tabs)")} className="items-center rounded-2xl border py-4" style={{ borderColor: c.border }}>
          <Text className="text-base font-semibold" style={{ color: c.text }}>
            Back to Home
          </Text>
        </Pressable>
      </Animated.View>
    </SafeAreaView>);
}
