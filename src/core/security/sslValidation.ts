import type { HostPinningConfig, SslValidationResult } from "./types";
export function normalizePublicKeyPin(pin: string): string {
    const trimmed = pin.trim();
    if (trimmed.startsWith("sha256/"))
        return trimmed;
    return `sha256/${trimmed}`;
}
export function extractHostname(url: string): string {
    return new URL(url).hostname.toLowerCase();
}
export function isHttpsUrl(url: string): boolean {
    try {
        return new URL(url).protocol === "https:";
    }
    catch {
        return false;
    }
}
export function validateRequestTarget(url: string, pinningConfig: HostPinningConfig | undefined): SslValidationResult {
    const hostname = extractHostname(url);
    if (!isHttpsUrl(url)) {
        return {
            valid: false,
            hostname,
            reason: "Only HTTPS requests are permitted for backend API traffic.",
        };
    }
    if (!pinningConfig) {
        return {
            valid: false,
            hostname,
            reason: `No certificate pinning configuration found for host "${hostname}".`,
        };
    }
    if (pinningConfig.requirePinning && pinningConfig.publicKeyPins.length === 0) {
        return {
            valid: false,
            hostname,
            reason: `Certificate pinning is required for "${hostname}" but no pins are configured.`,
        };
    }
    return {
        valid: true,
        hostname,
        pins: pinningConfig.publicKeyPins.map(normalizePublicKeyPin),
    };
}
export class SslValidationError extends Error {
    readonly hostname: string;
    readonly reason: string;
    constructor(hostname: string, reason: string) {
        super(`SSL validation failed for ${hostname}: ${reason}`);
        this.name = "SslValidationError";
        this.hostname = hostname;
        this.reason = reason;
    }
}
export class CertificatePinningError extends Error {
    readonly hostname: string;
    constructor(hostname: string, cause?: unknown) {
        const detail = cause instanceof Error ? cause.message : cause != null ? String(cause) : "unknown error";
        super(`Certificate pinning rejected the connection to ${hostname}: ${detail}`);
        this.name = "CertificatePinningError";
        this.hostname = hostname;
        if (cause instanceof Error && cause.stack) {
            this.stack = cause.stack;
        }
    }
}
