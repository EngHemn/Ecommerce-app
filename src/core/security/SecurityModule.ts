import { getPinningConfigForHost, getPinningConfigForUrl, getPinnedPublicKeyHashes } from "./certificatePinning";
import { noopRequestSigner, type NoOpRequestSigner } from "./requestSigning";
import { CertificatePinningError, extractHostname, SslValidationError, validateRequestTarget, } from "./sslValidation";
import { tokenManager, type TokenManager } from "./tokenManager";
import type { HostPinningConfig, IRequestSigner, SslValidationResult } from "./types";
export class SecurityModule {
    constructor(readonly tokenManager: TokenManager = tokenManager, private _requestSigner: IRequestSigner = noopRequestSigner) { }
    get requestSigner(): IRequestSigner {
        return this._requestSigner;
    }
    setRequestSigner(signer: IRequestSigner): void {
        this._requestSigner = signer;
    }
    getPinningConfigForHost(hostname: string): HostPinningConfig | undefined {
        return getPinningConfigForHost(hostname);
    }
    getPinningConfigForUrl(url: string): HostPinningConfig | undefined {
        return getPinningConfigForUrl(url);
    }
    getPinnedPublicKeyHashes(hostname: string): string[] {
        return getPinnedPublicKeyHashes(hostname);
    }
    validateRequestTarget(url: string): SslValidationResult {
        const hostname = extractHostname(url);
        const config = getPinningConfigForHost(hostname);
        return validateRequestTarget(url, config);
    }
    assertValidRequestTarget(url: string): Extract<SslValidationResult, {
        valid: true;
    }> {
        const result = this.validateRequestTarget(url);
        if (!result.valid) {
            throw new SslValidationError(result.hostname, result.reason);
        }
        return result;
    }
    wrapPinningFailure(hostname: string, cause: unknown): CertificatePinningError {
        return new CertificatePinningError(hostname, cause);
    }
}
export const securityModule = new SecurityModule();
export type { NoOpRequestSigner };
