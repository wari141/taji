import { prisma } from "@/lib/prisma";
import type { NotificationType } from "@prisma/client";
import { getPrefs } from "./notification-preferences";
import type { NotificationPrefs } from "@/lib/notification-type";

const prefForType: Record<NotificationType, keyof NotificationPrefs> = {
    BOOKING: "bookingUpdates",
    REMINDER: "bookingUpdates",
    OFFER: "promotions",
    INFO: "generalAlerts",
    APPRECIATION: "generalAlerts",
};

export async function createNotification(
    userId: string,
    type: NotificationType,
    title: string,
    body: string
) {
    const prefs = await getPrefs(userId);
    if (!prefs[prefForType[type]]) return null; // user opted out

    return prisma.notification.create({
        data: { userId, type, title, body },
    });
}