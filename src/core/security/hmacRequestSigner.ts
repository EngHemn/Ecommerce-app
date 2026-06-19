import * as Crypto from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { tokenManager } from "./tokenManager";
import type { IRequestSigner, SignableRequest } from "./types";
const INSTALL_SECRET_KEY = "techhiem.install_secret";
async function getInstallSecret(): Promise<string> {
    const existing = await SecureStore.getItemAsync(INSTALL_SECRET_KEY);
    if (existing)
        return existing;
    const bytes = await Crypto.getRandomBytesAsync(32);
    const secret = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    await SecureStore.setItemAsync(INSTALL_SECRET_KEY, secret);
    return secret;
}
function buildCanonicalPayload(request: SignableRequest): string {
    return [
        request.method.toUpperCase(),
        request.url,
        String(request.timestamp),
        request.body ?? "",
    ].join("\n");
}
export class HmacRequestSigner implements IRequestSigner {
    async sign(request: SignableRequest): Promise<string | null> {
        const accessToken = await tokenManager.getAccessToken();
        const secret = accessToken ?? (await getInstallSecret());
        const payload = buildCanonicalPayload(request);
        return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, `${payload}\n${secret}`);
    }
}
export const hmacRequestSigner = new HmacRequestSigner();
