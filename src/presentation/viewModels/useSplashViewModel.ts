import { useState, useEffect } from "react";
import { useAuthStore } from "../store/index";
export type SplashViewState = {
    readonly shouldNavigate: boolean;
    readonly isAuthenticated: boolean;
};
export function useSplashViewModel(): SplashViewState {
    const hydrated = useAuthStore((s) => s.hydrated);
    const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
    const [minTimeElapsed, setMinTimeElapsed] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setMinTimeElapsed(true), 2000);
        return () => clearTimeout(t);
    }, []);
    return {
        shouldNavigate: minTimeElapsed && hydrated,
        isAuthenticated,
    };
}
