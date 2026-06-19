import { useEffect, type ReactNode } from "react";
import { useRouter, useSegments } from "expo-router";
import { useAuthStore } from "../../presentation/store/authStore";
const PUBLIC_SEGMENTS = new Set(["index", "auth"]);
const PROTECTED_SEGMENTS = new Set([
    "(tabs)",
    "cart",
    "checkout",
    "order-success",
    "orders",
    "account",
    "categories",
    "product",
    "products",
]);
function isProtectedRoute(segments: string[]): boolean {
    const root = segments[0];
    if (!root)
        return false;
    return PROTECTED_SEGMENTS.has(root);
}
type AuthGateProps = {
    children: ReactNode;
};
export function AuthGate({ children }: AuthGateProps) {
    const router = useRouter();
    const segments = useSegments();
    const hydrated = useAuthStore((s) => s.hydrated);
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
    useEffect(() => {
        if (!hydrated)
            return;
        const root = segments[0];
        if (!root || PUBLIC_SEGMENTS.has(root))
            return;
        if (!isAuthenticated && isProtectedRoute(segments)) {
            router.replace("/auth");
            return;
        }
        if (isAuthenticated && root === "auth") {
            router.replace("/(tabs)");
        }
    }, [hydrated, isAuthenticated, segments, router]);
    return <>{children}</>;
}
