import { useState } from "react";
import { getContainer } from "../../core/di/container";
import type { UserProfile } from "../../domain/models/userProfile";
import { DUMMY_USER_PROFILE } from "../../data/dummy/userProfile";
export type MyDetailsViewState = {
    readonly profile: UserProfile;
    readonly saved: boolean;
};
export type MyDetailsViewModelActions = {
    readonly updateProfile: (patch: Partial<UserProfile>) => void;
    readonly saveProfile: () => void;
};
export function useMyDetailsViewModel(): {
    state: MyDetailsViewState;
    actions: MyDetailsViewModelActions;
} {
    const [profile, setProfile] = useState<UserProfile>(DUMMY_USER_PROFILE);
    const [saved, setSaved] = useState(false);
    const saveProfile = (): void => {
        getContainer()
            .supportRepository.saveUserProfile(profile)
            .then(() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        })
            .catch(() => { });
    };
    return {
        state: { profile, saved },
        actions: {
            updateProfile: (patch) => setProfile((p) => ({ ...p, ...patch })),
            saveProfile,
        },
    };
}
