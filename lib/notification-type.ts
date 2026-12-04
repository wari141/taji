export  type  NotificationFilter =
    | "all"
| "unread"
| "bookings"
| "promotions"
| "system";

export type NotificationKind =
    | "BOOKING"
| "REMINDER"
| "OFFER"
| "INFO"
| "APPRECIATION";

export type NotificationItem = {
    id: string;
    type: NotificationKind;
    title: string;
    body: string;
    read: boolean;
    createdAt: string;
}

export type NotificationPrefs = {
    bookingUpdates: boolean;
    promotions: boolean;
    generalAlerts: boolean;
    email: boolean;
}
export const defaultsPrefs: NotificationPrefs = {
    bookingUpdates: true,
    promotions: true,
    generalAlerts: true,
    email: false,
}