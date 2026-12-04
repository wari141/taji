"use client";

import {
    useOptimistic,
    useState,
    useSyncExternalStore,
    useTransition,
} from "react";
import {
    markAllNotificationsRead,
    markNotificationRead,
} from "@/actions/notifications";
import { Bell, BellOff, CheckCheck } from "lucide-react";
import type {
    NotificationFilter,
    NotificationItem,
} from "@/lib/notification-type";
import { groupByDate } from "@/lib/notification-utils";
import NotificationRow from  "@/app/components/notifications/NotificatioRow"
import SummaryCard from "@/app/components/notifications/SummaryCard";
import SettingsCard from "@/app/components/notifications/SettingsCard";
import  type {NotificationPrefs} from "@/lib/notification-type";

const filters: { id: NotificationFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "unread", label: "Unread" },
    { id: "bookings", label: "Bookings" },
    { id: "promotions", label: "Promotions" },
    { id: "system", label: "System" },
];

function matches(item: NotificationItem, filter: NotificationFilter) {
    switch (filter) {
        case "unread":
            return !item.read;
        case "bookings":
            return item.type === "BOOKING" || item.type === "REMINDER";
        case "promotions":
            return item.type === "OFFER";
        case "system":
            return item.type === "INFO" || item.type === "APPRECIATION";
        default:
            return true;
    }
}

const subscribe = () => () => {};

export default function NotificationsView({
                                              items: serverItems,
    prefs,
                                          }: {
    items: NotificationItem[];
    prefs: NotificationPrefs;
}) {
    const [filter, setFilter] = useState<NotificationFilter>("all");
    const [now] = useState(() => Date.now());

    const mounted = useSyncExternalStore(
        subscribe,
        () => true,
        () => false
    );
    const [items, applyOptimistic] = useOptimistic(
        serverItems,
        (
            state: NotificationItem[],
            action: { type: "one"; id: string } | { type: "all" }
        ) =>
            action.type === "all"
                ? state.map((i) => ({ ...i, read: true }))
                : state.map((i) => (i.id === action.id ? { ...i, read: true } : i))
    );
    const [, startTransition] = useTransition();

    function markOne(id: string) {
        startTransition(async () => {
            applyOptimistic({ type: "one", id });
            await markNotificationRead(id);
        });
    }

    function markAll() {
        startTransition(async () => {
            applyOptimistic({ type: "all" });
            await markAllNotificationsRead();
        });
    }

    const unreadCount = items.filter((i) => !i.read).length;
    const visible = items.filter((i) => matches(i, filter));

    return (
        <div  className="mx-auto max-w-6xl space-y-6 px-4 pb-10">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2a0a3d] via-[#4a1262] to-[#6b1a85] px-6 py-10 md:px-12 md:py-14">
                <div className="relative z-10 max-w-md">
                    <h1 className="text-4xl font-bold text-white md:text-5xl">
                        Notifications
                    </h1>
                    <p className="mt-3 text-sm italic text-[#E9D5F5] md:text-base">
                        Stay updated with your salon activity
                    </p>
                </div>
                <Bell
                    aria-hidden="true"
                    className="absolute right-8 top-1/2 hidden h-28 w-28 -translate-y-1/2 text-[#F5C16C]/80 md:block"
                />
            </section>

            <div className="flex flex-wrap items-center gap-2">
                {filters.map(({ id, label }) => {
                    const active = filter === id;
                    return (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setFilter(id)}
                            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                                active
                                    ? "bg-[#4a1262] text-white"
                                    : "bg-[#F6EEFA] text-[#2a0a3d] hover:bg-[#e6d3f0]"
                            }`}
                        >
                            {id === "all" ? `All notifications (${items.length})` : label}
                            {id === "unread" && unreadCount > 0 && (
                                <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EF9F27] px-1 text-xs font-semibold text-[#2a0a3d]">
                  {unreadCount}
                </span>
                            )}
                        </button>
                    );
                })}

                <button
                    onClick={() => {markAll()}}
                    type="button"
                    disabled={unreadCount === 0}
                    className="ml-auto inline-flex items-center gap-2 rounded-full border border-[#6b1a85] px-4 py-1.5 text-sm font-medium text-[#E9D5F5] transition hover:bg-[#4a1262] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <CheckCheck className="h-4 w-4" />
                    Mark all as read
                </button>
            </div>

            {!mounted ? (
                <p className="text-sm text-[#A8B5AC]">Loading...</p>
            ) : visible.length === 0 ? (
                <div className="flex flex-col items-center gap-2 rounded-2xl border border-[#304238] py-12 text-center">
                    <BellOff className="h-8 w-8 text-[#A8B5AC]" aria-hidden="true" />
                    <p className="font-semibold text-white">
                        {filter === "unread"
                            ? "No unread notifications"
                            : "You're all caught up"}
                    </p>
                    <p className="text-sm text-[#A8B5AC]">
                        New activity from the salon will show up here.
                    </p>
                </div>
            ) : (
                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
                <div className="space-y-6">
                    {groupByDate(visible, now).map((group) => {
                        const newCount = group.items.filter((i) => !i.read).length;
                        return (
                            <section key={group.label}>
                                <div className="mb-2 flex items-baseline justify-between">
                                    <h2 className="text-lg font-bold text-white">
                                        {group.label}
                                    </h2>
                                    {newCount > 0 && (
                                        <span className="text-sm font-medium text-[#F5C16C]">
                      {newCount} new
                    </span>
                                    )}
                                </div>
                                <ul className="space-y-2">
                                    {group.items.map((item) => (
                                        <NotificationRow onRead={markOne} key={item.id} item={item} now={now} />
                                    ))}
                                </ul>
                            </section>
                        );
                    })}
                </div>
                <aside className= "space-y-4">
                <SummaryCard items={items} />
                    <SettingsCard prefs={prefs}/>
                </aside>
                </div>

            )}
        </div>
    );
}