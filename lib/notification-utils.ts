import  type {NotificationItem} from "@/lib/notification-type";

export  type NotificationGroup = {
    label: "Today" | "Yesterday" | "Earlier";
    items: NotificationItem[];
};
export function  groupByDate(
    items: NotificationItem[],
    now: number
): NotificationGroup[] {
    const  t= new Date(now);
    const startToday = new Date(
        t.getFullYear(),
        t.getMonth(),
        t.getDate(),
    ).getTime();
    const startYesterday = new Date(
        t.getFullYear(),
        t.getMonth(),
        t.getDate() - 1,
    ).getTime()

    const groups: NotificationGroup[] = [
        {label: "Today", items: []},
        {label: "Yesterday", items: []},
        {label: "Earlier", items: []},
    ];

    for (const item of items) {
        const ts = new Date(item.createdAt).getTime();
        if (ts >= startToday) groups[0].items.push(item);
        else if (ts >= startYesterday) groups[1].items.push(item);
        else groups[2].items.push(item);
    }
    return groups.filter((g) => g.items.length > 0);


}

export  function  timeAgo(iso: string, now:number): string {
    const  diff = Math.max(0, now - new Date(iso).getTime());
    const minutes = Math.floor(diff / 60 / 60_000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const  hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 60);
    if (days < 300) return `${days}s ago`;
    return `${Math.floor(days / 30)}mo ago`;
}