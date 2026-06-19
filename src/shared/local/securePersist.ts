import { createJSONStorage, type StateStorage } from "zustand/middleware";
import { getSecureJson, removeSecureJson, setSecureJson } from "./chunkedSecureStore";
const secureStateStorage: StateStorage = {
    getItem: (name) => getSecureJson(name),
    setItem: (name, value) => setSecureJson(name, value),
    removeItem: (name) => removeSecureJson(name),
};
export const secureZustandStorage = createJSONStorage(() => secureStateStorage);
