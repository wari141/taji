import {prisma} from './prisma';
import {defaultsPrefs, type NotificationPrefs} from "@/lib/notification-type";

export async function getPrefs(userId: string): Promise<NotificationPrefs> {
    const row = await prisma.notificationPreference.findUnique({
        where: {userId},
    });
    if (!row) return defaultsPrefs;
    return {
        bookingUpdates: row.bookingUpdates,
        promotions: row.promotions,
        generalAlerts: row.generalAlerts,
        email: row.email,
    }
}