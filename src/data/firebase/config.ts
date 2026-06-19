import { getApps, initializeApp } from "firebase/app";
import { initializeAuth, getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";
import { tokenStorage } from "../../shared/local/secureStorage";
const firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: "tech-hiem.firebaseapp.com",
    projectId: "tech-hiem",
    storageBucket: "tech-hiem.appspot.com",
    messagingSenderId: "871814162415",
    appId: "1:871814162415:web:4a69155039eedaab03381a",
    measurementId: "G-H4Z04PFCCJ",
};
const isNewApp = !getApps().length;
export const app = isNewApp ? initializeApp(firebaseConfig) : getApps()[0]!;
function createAuth() {
    if (!isNewApp || Platform.OS === "web") {
        return getAuth(app);
    }
    const { getReactNativePersistence } = require("firebase/auth");
    return initializeAuth(app, {
        persistence: getReactNativePersistence(tokenStorage),
    });
}
export const auth = createAuth();
export const db = getFirestore(app);
export function isFirebaseConfigured(): boolean {
    return Boolean(firebaseConfig.apiKey);
}
