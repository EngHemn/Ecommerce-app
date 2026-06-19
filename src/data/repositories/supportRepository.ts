import type { ISupportRepository } from "../../domain/repositories/ISupportRepository";
import type { FAQ, HelpTopic } from "../../domain/models/support";
import type { PaymentMethod } from "../../domain/models/payment";
import type { UserProfile } from "../../domain/models/userProfile";
import { FAQ_DATA } from "../dummy/faq";
import { HELP_TOPICS } from "../dummy/helpCenter";
import { PAYMENT_METHODS } from "../dummy/paymentMethods";
import { DUMMY_USER_PROFILE } from "../dummy/userProfile";
export const supportRepository: ISupportRepository = {
    async getFaq(): Promise<FAQ[]> {
        return FAQ_DATA;
    },
    async getHelpTopics(): Promise<HelpTopic[]> {
        return HELP_TOPICS;
    },
    async getPaymentMethods(): Promise<PaymentMethod[]> {
        return PAYMENT_METHODS;
    },
    async getUserProfile(): Promise<UserProfile> {
        return { ...DUMMY_USER_PROFILE };
    },
    async saveUserProfile(profile: UserProfile): Promise<UserProfile> {
        return profile;
    },
};
