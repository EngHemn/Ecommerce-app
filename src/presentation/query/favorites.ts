import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { queryKeys } from "./queryClient";
import { getContainer } from "../../core/di/container";
import { useAuthStore } from "../store/index";
import { useFavoritesStore } from "../store/index";
import { isFirebaseConfigured } from "../../data/firebase/config";
export function useFavoriteIds(userId: string | null | undefined) {
    const { favoriteRepository } = getContainer();
    return useQuery({
        queryKey: queryKeys.favorites(userId ?? ""),
        queryFn: () => favoriteRepository.getFavoriteIds(userId!),
        enabled: Boolean(userId) && isFirebaseConfigured(),
    });
}
export function useSyncFavorites() {
    const user = useAuthStore((s) => s.user);
    const hydrated = useAuthStore((s) => s.hydrated);
    const favHydrated = useFavoritesStore((s) => s.hydrated);
    const syncFromRemote = useFavoritesStore((s) => s.syncFromRemote);
    const clear = useFavoritesStore((s) => s.clear);
    useEffect(() => {
        if (!hydrated || !favHydrated)
            return;
        if (!isFirebaseConfigured())
            return;
        if (user?.id) {
            syncFromRemote(user.id).catch(() => { });
        }
        else {
            clear();
        }
    }, [user?.id, hydrated, favHydrated, syncFromRemote, clear]);
}
