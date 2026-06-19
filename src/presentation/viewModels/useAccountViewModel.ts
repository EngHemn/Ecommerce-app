import { useAuthStore } from "../store/index";
import { signOutGoogle } from "../../data/auth/googleSignIn";
import { signOutFirebase } from "../../data/auth/firebaseAuth";
import type { User } from "../../domain/models/user";
export type AccountViewState = {
    readonly user: User | null;
};
export type AccountViewModelActions = {
    readonly logout: () => Promise<void>;
};
export function useAccountViewModel(): {
    state: AccountViewState;
    actions: AccountViewModelActions;
} {
    const user = useAuthStore((s) => s.user);
    const signOut = useAuthStore((s) => s.signOut);
    const logout = async (): Promise<void> => {
        await signOutGoogle();
        await signOutFirebase();
        signOut();
    };
    return {
        state: { user },
        actions: { logout },
    };
}
