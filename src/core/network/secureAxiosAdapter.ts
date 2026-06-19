import axios, { type AxiosAdapter, type AxiosResponse, type InternalAxiosRequestConfig, } from "axios";
import { fetch as sslFetch } from "react-native-ssl-pinning";
import { Platform } from "react-native";
import { securityModule } from "../security/SecurityModule";
import { CertificatePinningError, SslValidationError, } from "../security/sslValidation";
type SslPinningMethod = "DELETE" | "GET" | "POST" | "PUT";
function toSslPinningMethod(method: string | undefined): SslPinningMethod {
    const normalized = (method ?? "GET").toUpperCase();
    if (normalized === "DELETE" || normalized === "POST" || normalized === "PUT") {
        return normalized;
    }
    return "GET";
}
function flattenHeaders(headers: InternalAxiosRequestConfig["headers"]): Record<string, string> {
    if (!headers)
        return {};
    const flat: Record<string, string> = {};
    for (const [key, value] of Object.entries(headers)) {
        if (value == null || typeof value === "boolean")
            continue;
        flat[key] = Array.isArray(value) ? value.join(", ") : String(value);
    }
    return flat;
}
function serializeBody(data: unknown): string | undefined {
    if (data == null)
        return undefined;
    if (typeof data === "string")
        return data;
    return JSON.stringify(data);
}
async function parseResponseData(response: {
    json: () => Promise<unknown>;
    text: () => Promise<string>;
    bodyString?: string;
}): Promise<unknown> {
    if (response.bodyString != null && response.bodyString.length > 0) {
        try {
            return JSON.parse(response.bodyString);
        }
        catch {
            return response.bodyString;
        }
    }
    try {
        return await response.json();
    }
    catch {
        return response.text();
    }
}
function createAxiosResponse<T>(config: InternalAxiosRequestConfig, status: number, headers: Record<string, string>, data: T): AxiosResponse<T> {
    return {
        data,
        status,
        statusText: String(status),
        headers,
        config,
        request: {},
    };
}
async function executePinnedRequest<T>(config: InternalAxiosRequestConfig): Promise<AxiosResponse<T>> {
    const url = axios.getUri(config);
    const validation = securityModule.assertValidRequestTarget(url);
    const hostname = validation.hostname;
    const pins = validation.pins;
    const headers = flattenHeaders(config.headers);
    const body = serializeBody(config.data);
    try {
        const response = await sslFetch(url, {
            method: toSslPinningMethod(config.method),
            headers,
            body,
            timeoutInterval: config.timeout ?? 15000,
            pkPinning: true,
            sslPinning: {
                certs: [...pins],
            },
        });
        const data = (await parseResponseData(response)) as T;
        if (response.status >= 400) {
            const error = new axios.AxiosError(`Request failed with status code ${response.status}`, String(response.status), config, {}, createAxiosResponse(config, response.status, response.headers, data));
            throw error;
        }
        return createAxiosResponse(config, response.status, response.headers, data);
    }
    catch (error) {
        if (axios.isAxiosError(error))
            throw error;
        const message = error instanceof Error ? error.message.toLowerCase() : "";
        if (message.includes("pinning") ||
            message.includes("certificate") ||
            message.includes("ssl") ||
            message.includes("trust")) {
            throw securityModule.wrapPinningFailure(hostname, error);
        }
        throw error;
    }
}
export function createSecureAxiosAdapter(): AxiosAdapter {
    return async (config) => {
        const url = axios.getUri(config);
        securityModule.assertValidRequestTarget(url);
        if (Platform.OS === "web") {
            const adapter = axios.getAdapter(axios.defaults.adapter);
            return adapter(config);
        }
        return executePinnedRequest(config);
    };
}
