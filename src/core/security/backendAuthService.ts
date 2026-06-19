import axios from "axios";
import { API_BASE_URL } from "../../data/api/client";
import { createSecureApiClient } from "../network/createSecureApiClient";
import { tokenManager } from "./tokenManager";
const AUTH_PATH = process.env.EXPO_PUBLIC_API_AUTH_PATH?.trim() || "/auth/firebase";
const REFRESH_PATH = process.env.EXPO_PUBLIC_API_REFRESH_PATH?.trim() || "/auth/refresh";
type TokenPair = {
    accessToken: string;
    refreshToken?: string;
};
function parseTokenResponse(data: unknown): TokenPair | null {
    if (!data || typeof data !== "object")
        return null;
    const record = data as Record<string, unknown>;
    const accessToken = (typeof record.accessToken === "string" && record.accessToken) ||
        (typeof record.access_token === "string" && record.access_token) ||
        null;
    if (!accessToken)
        return null;
    const refreshToken = (typeof record.refreshToken === "string" && record.refreshToken) ||
        (typeof record.refresh_token === "string" && record.refresh_token) ||
        undefined;
    return { accessToken, refreshToken };
}
function isBackendConfigured(): boolean {
    return Boolean(API_BASE_URL);
}
function createAuthClient() {
    return createSecureApiClient({
        baseURL: API_BASE_URL,
        attachAuth: false,
        debugLabel: "auth",
    });
}
let refreshInFlight: Promise<string | null> | null = null;
export async function establishBackendSession(firebaseIdToken: string): Promise<void> {
    if (!isBackendConfigured())
        return;
    const client = createAuthClient();
    const response = await client.post(AUTH_PATH, { idToken: firebaseIdToken });
    const tokens = parseTokenResponse(response.data);
    if (!tokens)
        return;
    await tokenManager.setTokens(tokens.accessToken, tokens.refreshToken);
}
export async function refreshBackendAccessToken(): Promise<string | null> {
    if (!isBackendConfigured())
        return null;
    if (refreshInFlight)
        return refreshInFlight;
    refreshInFlight = (async () => {
        const refreshToken = await tokenManager.getRefreshToken();
        if (!refreshToken)
            return null;
        try {
            const client = createAuthClient();
            const response = await client.post(REFRESH_PATH, { refreshToken });
            const tokens = parseTokenResponse(response.data);
            if (!tokens)
                return null;
            await tokenManager.setTokens(tokens.accessToken, tokens.refreshToken ?? refreshToken);
            return tokens.accessToken;
        }
        catch {
            return null;
        }
        finally {
            refreshInFlight = null;
        }
    })();
    return refreshInFlight;
}
export async function clearBackendSession(): Promise<void> {
    await tokenManager.clearApiTokens();
}
type RetriableConfig = {
    _retry?: boolean;
};
export function attachTokenRefreshInterceptor(client: ReturnType<typeof axios.create>): void {
    client.interceptors.response.use((response) => response, async (error) => {
        if (!axios.isAxiosError(error) || error.response?.status !== 401) {
            throw error;
        }
        const original = error.config as RetriableConfig & typeof error.config;
        if (!original || original._retry) {
            throw error;
        }
        original._retry = true;
        const newToken = await refreshBackendAccessToken();
        if (!newToken) {
            await clearBackendSession();
            throw error;
        }
        original.headers = original.headers ?? {};
        original.headers.Authorization = `Bearer ${newToken}`;
        return client(original);
    });
}
