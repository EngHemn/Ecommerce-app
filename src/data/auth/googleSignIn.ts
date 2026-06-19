import Constants from "expo-constants";
import { Platform } from "react-native";
import { googleAuthConfig, isGoogleAuthConfigured } from "./googleConfig";
export const isExpoGo = Constants.appOwnership === "expo";
export function shouldUseBrowserGoogleSignIn(): boolean {
    return Platform.OS === "web";
}
type GoogleSignInModule = typeof import("@react-native-google-signin/google-signin");
let googleSignInModule: GoogleSignInModule | null = null;
let configured = false;
async function loadGoogleSignInModule(): Promise<GoogleSignInModule> {
    if (!googleSignInModule) {
        googleSignInModule = await import("@react-native-google-signin/google-signin");
    }
    return googleSignInModule;
}
export async function configureGoogleSignIn(): Promise<void> {
    if (configured || shouldUseBrowserGoogleSignIn() || !isGoogleAuthConfigured())
        return;
    const { GoogleSignin } = await loadGoogleSignInModule();
    GoogleSignin.configure({
        webClientId: googleAuthConfig.webClientId,
        iosClientId: googleAuthConfig.iosClientId || undefined,
        offlineAccess: false,
    });
    configured = true;
}
export async function signInWithGoogleNative(): Promise<string | null> {
    await configureGoogleSignIn();
    const { GoogleSignin, isSuccessResponse } = await loadGoogleSignInModule();
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const result = await GoogleSignin.signIn();
    if (isSuccessResponse(result) && result.data.idToken) {
        return result.data.idToken;
    }
    return null;
}
export async function signOutGoogle(): Promise<void> {
    if (shouldUseBrowserGoogleSignIn())
        return;
    try {
        await configureGoogleSignIn();
        const { GoogleSignin } = await loadGoogleSignInModule();
        await GoogleSignin.signOut();
    }
    catch {
    }
}
export async function getGoogleSignInErrorMessage(error: unknown): Promise<string | null> {
    if (shouldUseBrowserGoogleSignIn()) {
        return error instanceof Error ? error.message || "Google sign-in failed." : "Google sign-in failed.";
    }
    const { isErrorWithCode, statusCodes } = await loadGoogleSignInModule();
    if (isErrorWithCode(error)) {
        if (error.code === statusCodes.SIGN_IN_CANCELLED ||
            error.code === statusCodes.IN_PROGRESS) {
            return null;
        }
        if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
            return "Google Play Services is not available on this device.";
        }
        return error.message || "Google sign-in failed.";
    }
    return "Google sign-in failed.";
}
