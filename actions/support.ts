"use server";

import {resend} from "@/lib/resend";
type SupportState = { success?: string, error?: string };

const escapeHtml = (s: string) =>
    s
.replace(/&/g, "&amp;")
.replace(/</g, "&lt;")
.replace(/>/g, "&gt;")
.replace(/"/g, "&quot;");

export async function sendSupportMessage(
    _prevState: SupportState,
    formData: FormData,
): Promise<SupportState> {
    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !message) {
        return  { error: "Please fill in all fields"}
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { error: "Please enter a valid email address." };
    }
    if (message.length <= 10 || message.length > 100) {
        return { error: "message must be between 10 and 100 characters" };
    }

    const {error} = await resend.emails.send({
        from: "onBoarding@resend.dev",
        to: process.env.SUPPORT_EMAIL ?? "wariarifrank@gmail.com",
        replyTo: email,
        subject: ` Support message from ${name}`,
        html: `
        <p><strong>Name:</strong>${escapeHtml(name)}<p>
        <p><strong>Email:</strong>${escapeHtml(email)}<p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
`
    })
    if (error) {
        return {error: "We couldn't send your message. Please try again."};

    }
    return { success: "Message successfully sent! We we'll get back to you soon." };
}