import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image } from "expo-image";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing, } from "react-native-reanimated";
import { useSplashViewModel } from "../viewModels/useSplashViewModel";
const appIcon = require("../../../assets/icon.png");
export default function SplashScreen() {
    const router = useRouter();
    const { shouldNavigate, isAuthenticated } = useSplashViewModel();
    const scale = useSharedValue(1);
    useEffect(() => {
        scale.value = withRepeat(withTiming(1.08, { duration: 800, easing: Easing.inOut(Easing.ease) }), -1, true);
    }, [scale]);
    useEffect(() => {
        if (shouldNavigate) {
            router.replace(isAuthenticated ? "/(tabs)" : "/auth");
        }
    }, [shouldNavigate, isAuthenticated, router]);
    const logoStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));
    return (<View className="flex-1 items-center justify-center" style={{ backgroundColor: "#FFFFFF" }}>
      <Animated.View style={logoStyle}>
        <Image source={appIcon} style={{ width: 160, height: 160 }} contentFit="contain"/>
      </Animated.View>
      <Text className="mt-6 text-3xl font-extrabold" style={{ color: "#1A1A1A" }}>
        Tech-Hiem
      </Text>
      <Text className="mt-1 text-sm" style={{ color: "#616161" }}>
        Shop the latest tech with ease
      </Text>
      <Text className="absolute bottom-16 text-xs" style={{ color: "#9E9E9E" }}>
        Checking your account…
      </Text>
    </View>);
}
