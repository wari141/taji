"use server";

import { revalidatePath} from "next/cache";
import  {auth} from "@/lib/auth";
import  { prisma } from "@/lib/prisma";


async function requireUserId() {
    const  session = await auth()
    const userId = session?.user?.id;
    if (!userId) throw new Error("Unauthorized");
    return userId;
}

function  refresh() {
    revalidatePath("/", "layout");
}
export  async function markNotificationRead(id: string) {
    const  userId = await requireUserId()
    if (!id) return;
    await prisma.notification.updateMany({
        where: {id, userId, read: false},
        data: {read: true},
    });
    refresh();
}

export async function markAllNotificationsRead() {
    const  userId = await requireUserId()

    await prisma.notification.updateMany({
        where: {id: userId, read: false},
        data: {read: true},
    });
    refresh();
}

export type PrefsState = { success?: string; error?: string };

export async function savePreferences(
    _prev: PrefsState,
    formData: FormData
): Promise<PrefsState> {
    const userId = await requireUserId();

    const data = {
        bookingUpdates: formData.get("bookingUpdates") === "on",
        promotions: formData.get("promotions") === "on",
        generalAlerts: formData.get("generalAlerts") === "on",
        email: formData.get("email") === "on",
    };

    try {
        await prisma.notificationPreference.upsert({
            where: { userId },
            create: { userId, ...data },
            update: data,
        });
    } catch {
        return { error: "Couldn't save your settings. Please try again." };
    }

    revalidatePath("/notifications");
    return { success: "Settings saved." };
}