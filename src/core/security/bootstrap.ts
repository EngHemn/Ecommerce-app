import { securityModule } from "./SecurityModule";
import { startAuthSessionListener } from "./authSession";
import { hmacRequestSigner } from "./hmacRequestSigner";
let initialized = false;
export function initializeSecurity(): () => void {
    if (initialized) {
        return () => { };
    }
    initialized = true;
    securityModule.setRequestSigner(hmacRequestSigner);
    return startAuthSessionListener();
}
