import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { useAuthStore } from "../../presentation/store/authStore";
import type { User } from "../../shared/models/user";
import { auth, isFirebaseConfigured } from "../../shared/firebase/config";
import { clearBackendSession, establishBackendSession } from "./backendAuthService";
import { tokenManager } from "./tokenManager";
function mapFirebaseUser(fbUser: FirebaseUser): User {
    return {
        id: fbUser.uid,
        email: fbUser.email,
        displayName: fbUser.displayName,
        photoUrl: fbUser.photoURL,
    };
}
let unsubscribe: (() => void) | null = null;
async function syncSession(fbUser: FirebaseUser | null): Promise<void> {
    const { signIn, signOut, isAuthenticated } = useAuthStore.getState();
    if (!fbUser) {
        if (isAuthenticated)
            signOut();
        await clearBackendSession();
        return;
    }
    const user = mapFirebaseUser(fbUser);
    if (!isAuthenticated || useAuthStore.getState().user?.id !== user.id) {
        signIn(user);
    }
    try {
        const idToken = await fbUser.getIdToken();
        await establishBackendSession(idToken);
    }
    catch {
    }
}
export function startAuthSessionListener(): () => void {
    if (!isFirebaseConfigured()) {
        return () => { };
    }
    if (unsubscribe)
        return unsubscribe;
    unsubscribe = onAuthStateChanged(auth, (fbUser) => {
        void syncSession(fbUser);
    });
    return () => {
        unsubscribe?.();
        unsubscribe = null;
    };
}
export async function restoreBackendSessionFromFirebase(): Promise<void> {
    if (!isFirebaseConfigured() || !auth.currentUser)
        return;
    try {
        const idToken = await auth.currentUser.getIdToken();
        await establishBackendSession(idToken);
    }
    catch {
        await tokenManager.clearApiTokens();
    }
}
