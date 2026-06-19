import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Alert, Platform } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { useIdTokenAuthRequest } from "expo-auth-session/providers/google";
import type { User } from "../../domain/models/user";
import { getGoogleAuthRequestConfig, isGoogleAuthConfigured, } from "./googleConfig";
import { getGoogleSignInErrorMessage, isExpoGo, signInWithGoogleNative, } from "./googleSignIn";
import { signInWithFirebaseGoogle } from "./firebaseAuth";
import { isFirebaseConfigured } from "../firebase/config";
WebBrowser.maybeCompleteAuthSession();
const REDIRECT_OPTIONS = { scheme: "techhiem", path: "oauthredirect" } as const;
export type GoogleSignInApi = {
    signInWithGoogle: () => Promise<User | null>;
    loading: boolean;
    error: string | null;
    isConfigured: boolean;
    isReady: boolean;
    requiresDevBuild: boolean;
};
function useUnconfiguredGoogleSignIn(): GoogleSignInApi {
    const [error, setError] = useState<string | null>(null);
    const signInWithGoogle = useCallback(async (): Promise<User | null> => {
        const message = !isFirebaseConfigured()
            ? "Firebase is not configured. Add EXPO_PUBLIC_FIREBASE_API_KEY to your .env file."
            : "Google Sign-In is not configured. Add your OAuth client IDs to a .env file.";
        setError(message);
        Alert.alert("Google Sign-In", message);
        return null;
    }, []);
    return {
        signInWithGoogle,
        loading: false,
        error,
        isConfigured: false,
        isReady: true,
        requiresDevBuild: false,
    };
}
function useExpoGoBlockedSignIn(): GoogleSignInApi {
    const [error, setError] = useState<string | null>("Google Sign-In is not supported in Expo Go. Install a development build on your device.");
    const signInWithGoogle = useCallback(async (): Promise<User | null> => {
        const message = "Google blocks sign-in from Expo Go.\n\nRun this on your computer:\n\nnpx expo run:android\n\nThen open the Tech-Hiem app (not Expo Go) on your phone.";
        setError(message);
        Alert.alert("Development build required", message);
        return null;
    }, []);
    return {
        signInWithGoogle,
        loading: false,
        error,
        isConfigured: true,
        isReady: true,
        requiresDevBuild: true,
    };
}
function useNativeGoogleSignIn(): GoogleSignInApi {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const signInWithGoogle = useCallback(async (): Promise<User | null> => {
        if (!isGoogleAuthConfigured()) {
            const message = "Google Sign-In is not configured. Add your OAuth client IDs to a .env file.";
            setError(message);
            Alert.alert("Google Sign-In", message);
            return null;
        }
        setError(null);
        setLoading(true);
        try {
            const idToken = await signInWithGoogleNative();
            if (!idToken)
                return null;
            return await signInWithFirebaseGoogle(idToken);
        }
        catch (err) {
            const message = await getGoogleSignInErrorMessage(err);
            if (message) {
                setError(message);
                Alert.alert("Google Sign-In", message);
            }
            return null;
        }
        finally {
            setLoading(false);
        }
    }, []);
    return {
        signInWithGoogle,
        loading,
        error,
        isConfigured: isGoogleAuthConfigured(),
        isReady: true,
        requiresDevBuild: false,
    };
}
function useBrowserGoogleSignIn(): GoogleSignInApi {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const pendingSignIn = useRef<((user: User | null) => void) | null>(null);
    const [request, response, promptAsync] = useIdTokenAuthRequest(getGoogleAuthRequestConfig(), REDIRECT_OPTIONS);
    useEffect(() => {
        if (!pendingSignIn.current || !response)
            return;
        const finish = (user: User | null) => {
            pendingSignIn.current?.(user);
            pendingSignIn.current = null;
            setLoading(false);
        };
        const fail = async (err: unknown) => {
            const message = await getGoogleSignInErrorMessage(err);
            if (message) {
                setError(message);
                Alert.alert("Google Sign-In", message);
            }
            finish(null);
        };
        if (response.type === "success") {
            const idToken = response.params.id_token;
            if (idToken) {
                signInWithFirebaseGoogle(idToken).then(finish).catch(fail);
            }
            return;
        }
        if (response.type === "cancel" || response.type === "dismiss" || response.type === "error") {
            finish(null);
        }
    }, [response]);
    const signInWithGoogle = useCallback(async (): Promise<User | null> => {
        setError(null);
        setLoading(true);
        return new Promise<User | null>((resolve) => {
            pendingSignIn.current = resolve;
            promptAsync().catch(async (err) => {
                const message = await getGoogleSignInErrorMessage(err);
                if (message) {
                    setError(message);
                    Alert.alert("Google Sign-In", message);
                }
                pendingSignIn.current?.(null);
                pendingSignIn.current = null;
                setLoading(false);
            });
        });
    }, [promptAsync]);
    return {
        signInWithGoogle,
        loading,
        error,
        isConfigured: true,
        isReady: Boolean(request),
        requiresDevBuild: false,
    };
}
function BrowserGoogleSignInBridge({ children }: {
    children: (api: GoogleSignInApi) => ReactNode;
}) {
    const api = useBrowserGoogleSignIn();
    return <>{children(api)}</>;
}
function NativeGoogleSignInBridge({ children }: {
    children: (api: GoogleSignInApi) => ReactNode;
}) {
    const api = useNativeGoogleSignIn();
    return <>{children(api)}</>;
}
function ExpoGoBlockedBridge({ children }: {
    children: (api: GoogleSignInApi) => ReactNode;
}) {
    const api = useExpoGoBlockedSignIn();
    return <>{children(api)}</>;
}
function FallbackGoogleSignInBridge({ children }: {
    children: (api: GoogleSignInApi) => ReactNode;
}) {
    const api = useUnconfiguredGoogleSignIn();
    return <>{children(api)}</>;
}
export function GoogleSignInBridge({ children }: {
    children: (api: GoogleSignInApi) => ReactNode;
}) {
    if (Platform.OS === "web" && isGoogleAuthConfigured() && isFirebaseConfigured()) {
        return <BrowserGoogleSignInBridge>{children}</BrowserGoogleSignInBridge>;
    }
    if (isExpoGo) {
        return <ExpoGoBlockedBridge>{children}</ExpoGoBlockedBridge>;
    }
    if (isGoogleAuthConfigured() && isFirebaseConfigured()) {
        return <NativeGoogleSignInBridge>{children}</NativeGoogleSignInBridge>;
    }
    return <FallbackGoogleSignInBridge>{children}</FallbackGoogleSignInBridge>;
}
