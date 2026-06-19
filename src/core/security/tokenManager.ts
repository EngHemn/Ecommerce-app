import { tokenStorage, type TokenStorage } from "../../shared/local/secureStorage";
import { TOKEN_KEYS } from "./types";
export class TokenManager {
    constructor(private readonly storage: TokenStorage = tokenStorage) { }
    async getAccessToken(): Promise<string | null> {
        return this.storage.getItem(TOKEN_KEYS.accessToken);
    }
    async setAccessToken(token: string): Promise<void> {
        await this.storage.setItem(TOKEN_KEYS.accessToken, token);
    }
    async getRefreshToken(): Promise<string | null> {
        return this.storage.getItem(TOKEN_KEYS.refreshToken);
    }
    async setRefreshToken(token: string): Promise<void> {
        await this.storage.setItem(TOKEN_KEYS.refreshToken, token);
    }
    async setTokens(accessToken: string, refreshToken?: string): Promise<void> {
        await this.setAccessToken(accessToken);
        if (refreshToken) {
            await this.setRefreshToken(refreshToken);
        }
    }
    async clearApiTokens(): Promise<void> {
        await Promise.all([
            this.storage.removeItem(TOKEN_KEYS.accessToken),
            this.storage.removeItem(TOKEN_KEYS.refreshToken),
        ]);
    }
    async hasAccessToken(): Promise<boolean> {
        const token = await this.getAccessToken();
        return token != null && token.length > 0;
    }
}
export const tokenManager = new TokenManager();
