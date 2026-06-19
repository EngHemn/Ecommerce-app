import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ActivityIndicator, Platform, Pressable, Text, View, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GoogleSignInBridge } from "../../data/auth/useGoogleSignIn";
import { useAuthViewModel } from "../viewModels/useAuthViewModel";
import { useAppTheme } from "../../shared/theme/useAppTheme";
const appIcon = require("../../../assets/icon.png");
export default function AuthScreen() {
    const c = useAppTheme();
    const router = useRouter();
    const { onSignInSuccess } = useAuthViewModel();
    return (<GoogleSignInBridge>
      {({ signInWithGoogle, loading, error, isReady, requiresDevBuild }) => {
            const handleGoogleSignIn = async () => {
                const user = await signInWithGoogle();
                if (user) {
                    onSignInSuccess(user);
                    router.replace("/(tabs)");
                }
            };
            const disabled = loading || !isReady;
            return (<SafeAreaView className="flex-1" style={{ backgroundColor: c.background }}>
            <View className="flex-1 justify-center px-6">
              <View className="items-center">
                <Image source={appIcon} style={{ width: 96, height: 96, borderRadius: 16 }} contentFit="contain"/>
                <Text className="mt-4 text-2xl font-extrabold" style={{ color: c.text }}>
                  Welcome to Tech-Hiem
                </Text>
                <Text className="mt-1 text-center text-sm" style={{ color: c.textMuted }}>
                  Sign in with your Google account to continue shopping
                </Text>
              </View>

              <View className="mt-10">
                <Pressable onPress={handleGoogleSignIn} disabled={disabled} className="flex-row items-center justify-center gap-3 rounded-2xl border py-4" style={{
                    borderColor: c.border,
                    backgroundColor: c.card,
                    opacity: disabled ? 0.6 : 1,
                }}>
                  {loading ? (<ActivityIndicator color={c.text}/>) : (<Ionicons name="logo-google" size={20} color={c.text}/>)}
                  <Text className="text-base font-semibold" style={{ color: c.text }}>
                    {loading ? "Signing in…" : "Continue with Google"}
                  </Text>
                </Pressable>

                {requiresDevBuild ? (<View className="mt-4 rounded-2xl border px-4 py-3" style={{
                        borderColor: c.border,
                        backgroundColor: c.surface,
                    }}>
                    <Text className="text-sm font-semibold" style={{ color: c.text }}>
                      Expo Go cannot use Google Sign-In
                    </Text>
                    <Text className="mt-1 text-xs leading-5" style={{ color: c.textMuted }}>
                      Google blocks the Expo Go redirect URL. Install a
                      development build by running{" "}
                      <Text style={{
                        fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
                    }}>
                        npx expo run:android
                      </Text>
                      , then open the Tech-Hiem app (not Expo Go).
                    </Text>
                  </View>) : null}

                {error ? (<Text className="mt-3 text-center text-sm" style={{ color: c.error }}>
                    {error}
                  </Text>) : null}
              </View>
            </View>
          </SafeAreaView>);
        }}
    </GoogleSignInBridge>);
}
