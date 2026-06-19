const googleIosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? "";
function iosUrlSchemeFromClientId(iosClientId) {
    if (!iosClientId)
        return undefined;
    const id = iosClientId.replace(".apps.googleusercontent.com", "");
    return `com.googleusercontent.apps.${id}`;
}
const iosUrlScheme = iosUrlSchemeFromClientId(googleIosClientId);
const googleSignInPlugin = iosUrlScheme
    ? ["@react-native-google-signin/google-signin", { iosUrlScheme }]
    : "@react-native-google-signin/google-signin";
module.exports = {
    expo: {
        name: "Tech-Hiem",
        slug: "tech-hiem-rn",
        version: "1.0.0",
        orientation: "portrait",
        icon: "./assets/icon.png",
        scheme: "techhiem",
        userInterfaceStyle: "automatic",
        newArchEnabled: true,
        splash: {
            image: "./assets/splash.png",
            resizeMode: "contain",
            backgroundColor: "#FFFFFF",
        },
        assetBundlePatterns: ["**/*"],
        ios: {
            supportsTablet: true,
            bundleIdentifier: "techapp",
        },
        android: {
            adaptiveIcon: {
                foregroundImage: "./assets/adaptive-icon.png",
                backgroundColor: "#FFFFFF",
            },
            package: "com.example.ECommerce",
            googleServicesFile: "./google-services.json",
        },
        web: {
            bundler: "metro",
            output: "single",
            favicon: "./assets/favicon.png",
        },
        plugins: [
            "./plugins/withAndroidDebugKeystore.js",
            "./plugins/withAndroidGradleProperties.js",
            ["expo-router", { root: "src/presentation/screens" }],
            [
                "expo-splash-screen",
                {
                    image: "./assets/splash.png",
                    resizeMode: "contain",
                    backgroundColor: "#FFFFFF",
                },
            ],
            [
                "expo-notifications",
                {
                    color: "#1A1A1A",
                },
            ],
            googleSignInPlugin,
            "expo-web-browser",
        ],
        experiments: {
            typedRoutes: true,
        },
        extra: {
            googleWebClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? "",
            googleIosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? "",
            googleAndroidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? "",
        },
    },
};
