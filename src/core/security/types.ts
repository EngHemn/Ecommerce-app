export type HostPinningConfig = {
    hostname: string;
    publicKeyPins: readonly string[];
    requirePinning: boolean;
};
export type SslValidationResult = {
    valid: true;
    hostname: string;
    pins: readonly string[];
} | {
    valid: false;
    hostname: string;
    reason: string;
};
export type SignableRequest = {
    method: string;
    url: string;
    body?: string;
    timestamp: number;
};
export interface IRequestSigner {
    sign(request: SignableRequest): Promise<string | null>;
}
export const TOKEN_KEYS = {
    accessToken: "techhiem.api.access_token",
    refreshToken: "techhiem.api.refresh_token",
} as const;
