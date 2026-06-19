import Constants from "expo-constants";
import { Platform } from "react-native";
export const googleAuthConfig = {
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? "",
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? "",
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? "",
};
export function isGoogleAuthConfigured(): boolean {
    return Boolean(googleAuthConfig.webClientId);
}
export function getGoogleAuthRequestConfig() {
    const web = googleAuthConfig.webClientId || undefined;
    return {
        webClientId: web,
        iosClientId: googleAuthConfig.iosClientId || web,
        androidClientId: googleAuthConfig.androidClientId || web,
        selectAccount: true as const,
    };
}
export function iosUrlSchemeFromClientId(iosClientId: string): string | undefined {
    if (!iosClientId)
        return undefined;
    const id = iosClientId.replace(".apps.googleusercontent.com", "");
    return `com.googleusercontent.apps.${id}`;
}
