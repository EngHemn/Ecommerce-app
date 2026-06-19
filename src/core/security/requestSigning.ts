import type { IRequestSigner, SignableRequest } from "./types";
export class NoOpRequestSigner implements IRequestSigner {
    async sign(_request: SignableRequest): Promise<string | null> {
        return null;
    }
}
export const noopRequestSigner = new NoOpRequestSigner();
