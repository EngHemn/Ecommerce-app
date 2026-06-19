export type PaymentIconKey = "PHONE_ANDROID" | "ACCOUNT_BALANCE" | "ACCOUNT_WALLET" | "RECEIPT" | "GIFT_CARD" | "MORE_OPTIONS" | "PHONE_LINK_LOCK" | "SCHEDULE" | "DONE_ALL" | "LOCK" | "CREDIT_CARD" | "EDIT" | "SECURITY" | "ACCESS_TIME" | "EMAIL" | "STAR";
export interface PaymentDetail {
    text: string;
    iconKey: PaymentIconKey;
}
export interface PaymentMethod {
    id: string;
    title: string;
    type: string;
    description: string;
    iconKey: PaymentIconKey;
    details: PaymentDetail[];
    isAvailable: boolean;
}
export const PAYMENT_ICON_MAP: Record<PaymentIconKey, string> = {
    PHONE_ANDROID: "phone-portrait-outline",
    ACCOUNT_BALANCE: "business-outline",
    ACCOUNT_WALLET: "wallet-outline",
    RECEIPT: "receipt-outline",
    GIFT_CARD: "gift-outline",
    MORE_OPTIONS: "ellipsis-horizontal-circle-outline",
    PHONE_LINK_LOCK: "lock-closed-outline",
    SCHEDULE: "calendar-outline",
    DONE_ALL: "checkmark-done-outline",
    LOCK: "lock-closed-outline",
    CREDIT_CARD: "card-outline",
    EDIT: "create-outline",
    SECURITY: "shield-checkmark-outline",
    ACCESS_TIME: "time-outline",
    EMAIL: "mail-outline",
    STAR: "star-outline",
};
