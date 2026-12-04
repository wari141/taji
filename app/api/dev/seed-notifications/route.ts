import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000);

export async function GET() {
    if (process.env.NODE_ENV === "production") {
        return NextResponse.json({ error: "Not available" }, { status: 404 });
    }

    const session = await auth();
    const userId = session?.user?.id;
    if (!userId) {
        return NextResponse.json({ error: "Log in first" }, { status: 401 });
    }

    await prisma.notification.createMany({
        data: [
            {
                userId,
                type: "BOOKING",
                title: "Booking Confirmed",
                body: "Your appointment for Braids is confirmed for Nov 30 at 10:00 AM.",
                read: false,
                createdAt: ago(2),
            },
            {
                userId,
                type: "OFFER",
                title: "Special Offer Just for You!",
                body: "Get 20% OFF on all spa treatments this week.",
                read: false,
                createdAt: ago(15),
            },
            {
                userId,
                type: "REMINDER",
                title: "Appointment Reminder",
                body: "Your Facial Treatment is tomorrow at 3:00 PM.",
                read: true,
                createdAt: ago(60 * 26),
            },
            {
                userId,
                type: "INFO",
                title: "Welcome to Taji Curls",
                body: "Thank you for joining our beauty family!",
                read: true,
                createdAt: ago(60 * 24 * 3),
            },
            {
                userId,
                type: "APPRECIATION",
                title: "We Appreciate You!",
                body: "Enjoy 10% OFF on your next booking.",
                read: true,
                createdAt: ago(60 * 24 * 4),
            },
        ],
    });

    return NextResponse.json({ ok: true });
}