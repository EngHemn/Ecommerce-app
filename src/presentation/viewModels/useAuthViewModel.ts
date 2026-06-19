import { useAuthStore } from "../store/index";
import type { User } from "../../domain/models/user";
export type AuthViewModelActions = {
    readonly onSignInSuccess: (user: User) => void;
};
export function useAuthViewModel(): AuthViewModelActions {
    const signIn = useAuthStore((s) => s.signIn);
    const onSignInSuccess = (user: User): void => {
        signIn(user);
    };
    return { onSignInSuccess };
}
