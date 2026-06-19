import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";
import { useCartStore, useAddressStore, useAuthStore } from "../store/index";
import { useSaveOrder } from "../query/orders";
import { computeCheckoutTotal, buildOrderFromCheckout, CheckoutDraftSchema, } from "../../domain/usecases/checkout.usecase";
import { scheduleOrderConfirmationNotification } from "../../data/services/orderNotificationService";
import type { CheckoutDraft, Address } from "../../domain/models/address";
import type { Order } from "../../domain/models/order";
export type CheckoutViewState = {
    readonly items: ReturnType<typeof useCartStore.getState>["items"];
    readonly total: number;
    readonly addresses: Address[];
    readonly userEmail: string;
    readonly isSubmitting: boolean;
    readonly keyboardVisible: boolean;
    readonly checkoutSchema: typeof CheckoutDraftSchema;
};
export type CheckoutViewModelActions = {
    readonly buildOrder: (draft: CheckoutDraft) => Order;
    readonly submitOrder: (order: Order, callbacks: {
        onSuccess: (orderId: string) => void;
        onError?: () => void;
    }) => void;
    readonly clearCart: () => void;
};
export function useCheckoutViewModel(): {
    state: CheckoutViewState;
    actions: CheckoutViewModelActions;
} {
    const items = useCartStore((s) => s.items);
    const clearCart = useCartStore((s) => s.clear);
    const addresses = useAddressStore((s) => s.addresses);
    const user = useAuthStore((s) => s.user);
    const saveOrder = useSaveOrder();
    const [keyboardVisible, setKeyboardVisible] = useState(false);
    useEffect(() => {
        const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
        const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
        const showSub = Keyboard.addListener(showEvent, () => setKeyboardVisible(true));
        const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardVisible(false));
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);
    const total = computeCheckoutTotal(items);
    const buildOrder = (draft: CheckoutDraft): Order => buildOrderFromCheckout(draft, items, user?.id ?? "guest", total);
    const submitOrder = (order: Order, callbacks: {
        onSuccess: (orderId: string) => void;
        onError?: () => void;
    }): void => {
        saveOrder.mutate(order, {
            onSuccess: (saved) => {
                scheduleOrderConfirmationNotification(saved.id).catch(() => { });
                clearCart();
                callbacks.onSuccess(saved.id);
            },
            onError: callbacks.onError,
        });
    };
    return {
        state: {
            items,
            total,
            addresses,
            userEmail: user?.email ?? "",
            isSubmitting: saveOrder.isPending,
            keyboardVisible,
            checkoutSchema: CheckoutDraftSchema,
        },
        actions: { buildOrder, submitOrder, clearCart },
    };
}
