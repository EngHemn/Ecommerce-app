import { Platform } from "react-native";
import Constants, { ExecutionEnvironment } from "expo-constants";
export const ORDER_NOTIFICATION_DELAY_MINUTES = 2;
export const ORDER_CHANNEL_ID = "order_status_channel";
export const ORDER_CATEGORY_ID = "order_status";
export const NotificationAction = {
    RECEIVED: "RECEIVED",
    NOT_RECEIVED: "NOT_RECEIVED",
} as const;
let configured = false;
export function isExpoGo(): boolean {
    return Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
}
type NotificationsModule = typeof import("expo-notifications");
async function loadNotifications(): Promise<NotificationsModule | null> {
    if (isExpoGo()) {
        if (__DEV__) {
            console.warn("[notifications] Skipped in Expo Go — use a development build for order notifications.");
        }
        return null;
    }
    try {
        return await import("expo-notifications");
    }
    catch (error) {
        if (__DEV__)
            console.warn("[notifications] Module unavailable:", error);
        return null;
    }
}
export async function configureOrderNotifications(): Promise<void> {
    const Notifications = await loadNotifications();
    if (!Notifications || configured)
        return;
    configured = true;
    Notifications.setNotificationHandler({
        handleNotification: async () => ({
            shouldShowBanner: true,
            shouldShowList: true,
            shouldPlaySound: true,
            shouldSetBadge: false,
        }),
    });
    if (Platform.OS === "android") {
        await Notifications.setNotificationChannelAsync(ORDER_CHANNEL_ID, {
            name: "Order Status",
            importance: Notifications.AndroidImportance.HIGH,
            vibrationPattern: [0, 250, 250, 250],
        });
    }
    await Notifications.setNotificationCategoryAsync(ORDER_CATEGORY_ID, [
        { identifier: NotificationAction.RECEIVED, buttonTitle: "Received" },
        { identifier: NotificationAction.NOT_RECEIVED, buttonTitle: "Not Received" },
    ]);
}
export async function requestNotificationPermissions(): Promise<boolean> {
    const Notifications = await loadNotifications();
    if (!Notifications)
        return false;
    const settings = await Notifications.getPermissionsAsync();
    if (settings.granted)
        return true;
    const request = await Notifications.requestPermissionsAsync();
    return request.granted;
}
export async function scheduleOrderConfirmationNotification(orderId: string, delayMinutes: number = ORDER_NOTIFICATION_DELAY_MINUTES): Promise<void> {
    const Notifications = await loadNotifications();
    if (!Notifications)
        return;
    await configureOrderNotifications();
    const granted = await requestNotificationPermissions();
    if (!granted)
        return;
    const seconds = Math.max(1, Math.round(delayMinutes * 60));
    await Notifications.scheduleNotificationAsync({
        identifier: `order_${orderId}`,
        content: {
            title: "Order Received?",
            body: "Did you receive your order?",
            data: { orderId },
            categoryIdentifier: ORDER_CATEGORY_ID,
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds,
            channelId: ORDER_CHANNEL_ID,
        },
    });
}
export function setupOrderNotificationResponseListener(onResponse: (orderId: string, actionIdentifier: string) => void | Promise<void>): () => void {
    let subscription: {
        remove: () => void;
    } | null = null;
    let cancelled = false;
    void (async () => {
        const Notifications = await loadNotifications();
        if (!Notifications || cancelled)
            return;
        await configureOrderNotifications();
        subscription = Notifications.addNotificationResponseReceivedListener((response) => {
            const orderId = response.notification.request.content.data?.orderId as string | undefined;
            if (!orderId)
                return;
            void onResponse(orderId, response.actionIdentifier);
        });
    })();
    return () => {
        cancelled = true;
        subscription?.remove();
    };
}
