import type { FAQ, HelpTopic } from "../models/support";
import type { PaymentMethod } from "../models/payment";
import type { UserProfile } from "../models/userProfile";
export interface ISupportRepository {
    getFaq(): Promise<FAQ[]>;
    getHelpTopics(): Promise<HelpTopic[]>;
    getPaymentMethods(): Promise<PaymentMethod[]>;
    getUserProfile(): Promise<UserProfile>;
    saveUserProfile(profile: UserProfile): Promise<UserProfile>;
}
