export interface FAQ {
    id: string;
    question: string;
    answer: string;
}
export type HelpIconKey = "PERSON_ADD" | "SHIPPING" | "REFUND" | "ACCOUNT" | "SECURITY" | "CART" | "FAVORITE" | "OFFER" | "SUPPORT" | "CONTACT";
export interface HelpTopic {
    id: string;
    title: string;
    description: string;
    iconKey: HelpIconKey;
    details: string;
}
export const HELP_ICON_MAP: Record<HelpIconKey, string> = {
    PERSON_ADD: "person-add-outline",
    SHIPPING: "cube-outline",
    REFUND: "cash-outline",
    ACCOUNT: "person-circle-outline",
    SECURITY: "shield-checkmark-outline",
    CART: "cart-outline",
    FAVORITE: "heart-outline",
    OFFER: "pricetag-outline",
    SUPPORT: "construct-outline",
    CONTACT: "call-outline",
};
