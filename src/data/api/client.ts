import { createSecureApiClient } from "../../core/network/createSecureApiClient";
import { ARTICLE_BASE_URL } from "../../core/constants/env";
export { ARTICLE_BASE_URL } from "../../core/constants/env";
export const API_TIMEOUT_MS = 15000;
export const CONTENT_BASE_URL = "https://bible-api.com/";
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL?.trim() ?? "";
export const articleClient = createSecureApiClient({
    baseURL: ARTICLE_BASE_URL,
    timeout: API_TIMEOUT_MS,
    debugLabel: "article",
});
export const contentClient = createSecureApiClient({
    baseURL: CONTENT_BASE_URL,
    timeout: API_TIMEOUT_MS,
    debugLabel: "content",
});
export const backendClient = API_BASE_URL
    ? createSecureApiClient({
        baseURL: API_BASE_URL,
        timeout: API_TIMEOUT_MS,
        attachAuth: true,
        debugLabel: "backend",
    })
    : null;
