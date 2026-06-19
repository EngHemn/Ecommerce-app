import axios, { type AxiosInstance, type CreateAxiosDefaults } from "axios";
import { attachTokenRefreshInterceptor } from "../security/backendAuthService";
import { securityModule } from "../security/SecurityModule";
import { createSecureAxiosAdapter } from "./secureAxiosAdapter";
export type SecureApiClientOptions = CreateAxiosDefaults & {
    attachAuth?: boolean;
    debugLabel?: string;
};
export function createSecureApiClient(options: SecureApiClientOptions = {}): AxiosInstance {
    const { attachAuth = false, debugLabel, ...axiosDefaults } = options;
    const client = axios.create({
        timeout: 15000,
        headers: { Accept: "application/json" },
        ...axiosDefaults,
        adapter: createSecureAxiosAdapter(),
    });
    if (attachAuth) {
        client.interceptors.request.use(async (config) => {
            const token = await securityModule.tokenManager.getAccessToken();
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            const url = axios.getUri(config);
            const timestamp = Date.now();
            const body = config.data == null
                ? undefined
                : typeof config.data === "string"
                    ? config.data
                    : JSON.stringify(config.data);
            const signature = await securityModule.requestSigner.sign({
                method: (config.method ?? "GET").toUpperCase(),
                url,
                body,
                timestamp,
            });
            if (signature) {
                config.headers["X-Request-Timestamp"] = String(timestamp);
                config.headers["X-Request-Signature"] = signature;
            }
            return config;
        });
        attachTokenRefreshInterceptor(client);
    }
    if (__DEV__ && debugLabel) {
        client.interceptors.request.use((config) => {
            console.log(`[${debugLabel}] ${config.method?.toUpperCase()} ${config.url}`);
            return config;
        });
    }
    return client;
}
