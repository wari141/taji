"use client";

import Link from "next/link";
import { Bell, CalendarDays, Gift, Heart, Info } from "lucide-react";
import type {
    NotificationItem,
    NotificationKind,
} from "@/lib/notification-type";
import { timeAgo } from "@/lib/notification-utils";

const styles: Record<
    NotificationKind,
    { icon: typeof Bell; className: string }
> = {
    BOOKING: { icon: CalendarDays, className: "bg-[#E6DDF7] text-[#4a1262]" },
    REMINDER: { icon: Bell, className: "bg-[#E6DDF7] text-[#4a1262]" },
    OFFER: { icon: Gift, className: "bg-[#FDEBC8] text-[#8a5a00]" },
    INFO: { icon: Info, className: "bg-[#DDE8FB] text-[#1f4fb0]" },
    APPRECIATION: { icon: Heart, className: "bg-[#FBE3EC] text-[#d4244e]" },
};

const actions: Partial<
    Record<NotificationKind, { label: string; href: string }>
> = {
    BOOKING: { label: "View details", href: "/bookings" },
    REMINDER: { label: "View details", href: "/bookings" },
    OFFER: { label: "Claim offer", href: "/services" },
};

export default function NotificationRow({
                                            item,
                                            now,
                                            onRead,
                                        }: {
    item: NotificationItem;
    now: number;
    onRead: (id: string) => void;
}) {
    const { icon: Icon, className } = styles[item.type];
    const action = actions[item.type];

    return (
        <li
            className={`flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center ${
                item.read
                    ? "border-[#e6d3f0] bg-[#F6EEFA]"
                    : "border-[#7F77DD] bg-white"
            }`}
        >
            <div className="flex min-w-0 flex-1 items-start gap-3">
        <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${className}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
                <div className="min-w-0">
                    <p className="font-semibold text-[#2a0a3d]">{item.title}</p>
                    <p className="text-sm text-[#5b3a6e]">{item.body}</p>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-center">
        <span className="flex items-center gap-1 text-xs text-[#5b3a6e]">
          <time dateTime={item.createdAt}>{timeAgo(item.createdAt, now)}</time>
            {!item.read && (
                <button
                    type="button"
                    onClick={() => onRead(item.id)}
                    aria-label="Mark as read"
                    title="Mark as read"
                    className="flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#e6d3f0]"
                >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#6b1a85]" />
                </button>
            )}
        </span>
                {action && (
                    <Link
                        href={action.href}
                        onClick={() => !item.read && onRead(item.id)}
                        className="rounded-full border border-[#6b1a85] px-3 py-1 text-xs font-medium text-[#4a1262] transition hover:bg-[#4a1262] hover:text-white"
                    >
                        {action.label}
                    </Link>
                )}
            </div>
        </li>
    );
}