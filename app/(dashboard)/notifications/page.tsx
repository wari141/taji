import {redirect} from "next/navigation";
import { auth} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import  NotificationsView from "@/app/components/notifications/NotificationsView";
import  {getPrefs} from "@/lib/notification-preferences";

export default async function NotificatonsPage() {
    const session = await auth()
    const userId = session?.user?.id;
    if (!userId) redirect("/login");

    const rows = await prisma.notification.findMany({
        where: {userId},
        orderBy: {createdAt: "desc"},
    });
    const items = rows.map((n) => ({
        id: n.id,
        type: n.type,
        title: n.title,
        body: n.body,
        read: n.read,
        createdAt: n.createdAt.toISOString(),
    }))
    const prefs = await  getPrefs(userId)
    return <NotificationsView items={items} prefs={prefs}  />
}