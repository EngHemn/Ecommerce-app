import type { HostPinningConfig } from "./types";
import { normalizePublicKeyPin } from "./sslValidation";
const BUILTIN_HOST_PINS: readonly HostPinningConfig[] = [
    {
        hostname: "dev.to",
        requirePinning: true,
        publicKeyPins: [
            "sha256/0rWFl4evmDWUigqsMTYN4lfqRit1vvmjlLvwj29a+OM=",
            "sha256/biIcgxJw7HM1TbdJxioNUtXUL4DAGP3v1bLiXlQJxHw=",
        ],
    },
    {
        hostname: "bible-api.com",
        requirePinning: true,
        publicKeyPins: [
            "sha256/ZtD2tduDVva5pPxo2/hOvX4g4XnKyAZxOuEQg3HyxA4=",
            "sha256/iFvwVyJSxnQdyaUvUERIf+8qk7gRze3612JMwoO3zdU=",
        ],
    },
];
function parseEnvPins(raw: string | undefined): string[] {
    if (!raw?.trim())
        return [];
    return raw
        .split(",")
        .map((pin) => normalizePublicKeyPin(pin))
        .filter(Boolean);
}
function customBackendConfig(): HostPinningConfig | null {
    const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();
    if (!baseUrl)
        return null;
    let hostname: string;
    try {
        hostname = new URL(baseUrl).hostname.toLowerCase();
    }
    catch {
        return null;
    }
    const envPins = parseEnvPins(process.env.EXPO_PUBLIC_API_SSL_PINS);
    return {
        hostname,
        requirePinning: true,
        publicKeyPins: envPins,
    };
}
function buildRegistry(): ReadonlyMap<string, HostPinningConfig> {
    const map = new Map<string, HostPinningConfig>();
    for (const config of BUILTIN_HOST_PINS) {
        map.set(config.hostname, config);
    }
    const custom = customBackendConfig();
    if (custom) {
        map.set(custom.hostname, custom);
    }
    return map;
}
let _registry: ReadonlyMap<string, HostPinningConfig> | null = null;
export function getPinningRegistry(): ReadonlyMap<string, HostPinningConfig> {
    if (!_registry)
        _registry = buildRegistry();
    return _registry;
}
export function resetPinningRegistry(): void {
    _registry = null;
}
export function getPinningConfigForHost(hostname: string): HostPinningConfig | undefined {
    return getPinningRegistry().get(hostname.toLowerCase());
}
export function getPinningConfigForUrl(url: string): HostPinningConfig | undefined {
    try {
        return getPinningConfigForHost(new URL(url).hostname);
    }
    catch {
        return undefined;
    }
}
export function getPinnedPublicKeyHashes(hostname: string): string[] {
    const config = getPinningConfigForHost(hostname);
    if (!config)
        return [];
    return config.publicKeyPins.map(normalizePublicKeyPin);
}
