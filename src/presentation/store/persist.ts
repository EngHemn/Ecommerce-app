import AsyncStorage from "@react-native-async-storage/async-storage";
import { createJSONStorage, type StateStorage } from "zustand/middleware";
import { secureZustandStorage } from "../../shared/local/securePersist";

const asyncStateStorage: StateStorage = {
    getItem: (name) => AsyncStorage.getItem(name),
    setItem: (name, value) => AsyncStorage.setItem(name, value),
    removeItem: (name) => AsyncStorage.removeItem(name),
};

export const zustandStorage = createJSONStorage(() => asyncStateStorage);
export { secureZustandStorage };
