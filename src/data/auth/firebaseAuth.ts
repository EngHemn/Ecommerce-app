import { GoogleAuthProvider, signInWithCredential, signOut as firebaseSignOut, type User as FirebaseUser, } from "firebase/auth";
import { auth } from "../firebase/config";
import type { User } from "../../domain/models/user";
import { tokenManager } from "../../core/security/tokenManager";
function mapFirebaseUser(fbUser: FirebaseUser): User {
    return {
        id: fbUser.uid,
        email: fbUser.email,
        displayName: fbUser.displayName,
        photoUrl: fbUser.photoURL,
    };
}
export async function signInWithFirebaseGoogle(idToken: string): Promise<User> {
    const credential = GoogleAuthProvider.credential(idToken);
    const result = await signInWithCredential(auth, credential);
    return mapFirebaseUser(result.user);
}
export async function signOutFirebase(): Promise<void> {
    await firebaseSignOut(auth);
    await tokenManager.clearApiTokens();
}
