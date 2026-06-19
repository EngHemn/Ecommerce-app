import "../../../global.css";
import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClientProvider } from "@tanstack/react-query";
import * as SplashScreen from "expo-splash-screen";
import { queryClient } from "../query/queryClient";
import { useAppTheme } from "../../shared/theme/useAppTheme";
import { useRootViewModel } from "../viewModels/useRootViewModel";
import { AuthGate } from "../../core/security/AuthGate";
import { initializeSecurity } from "../../core/security/bootstrap";
SplashScreen.preventAutoHideAsync().catch(() => { });
function RootStack() {
    const c = useAppTheme();
    return (<>
      <StatusBar style={c.isDark ? "light" : "dark"}/>
      <Stack screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: c.background },
            animation: "slide_from_right",
        }}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="auth"/>
        <Stack.Screen name="(tabs)"/>
        <Stack.Screen name="cart" options={{ presentation: "card" }}/>
        <Stack.Screen name="order-success" options={{ gestureEnabled: false }}/>
      </Stack>
    </>);
}
export default function RootLayout() {
    const vm = useRootViewModel();
    useEffect(() => {
        SplashScreen.hideAsync().catch(() => { });
        return initializeSecurity();
    }, []);
    useEffect(() => {
        return vm.initNotificationListener();
    }, [vm]);
    return (<GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <AuthGate>
            <RootStack />
          </AuthGate>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>);
}
