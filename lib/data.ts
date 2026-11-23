import { CalendarDays, CreditCard, Gem, User } from "lucide-react";

export type HelpCategory =
    | "bookings"
    | "payments"
    | "services"
    | "account";

export const categories: {
    id: HelpCategory;
    label: string;
    icon: typeof CalendarDays;
}[] = [
    { id: "bookings", label: "Bookings & Appointments", icon: CalendarDays },
    { id: "payments", label: "Payments & Pricing", icon: CreditCard },
    { id: "services", label: "Services & Stylists", icon: Gem },
    { id: "account", label: "Account & Profile", icon: User },
];

export type Faq = {
    id: string;
    category: HelpCategory;
    question: string;
    answer: string;
};

// Placeholder answers: edit these to match your real policies.
export const faqs: Faq[] = [
    {
        id: "book",
        category: "bookings",
        question: "How do I book an appointment?",
        answer:
            "Go bookings, choose what you'd like,  date and time, then confirm. You'll get a notification once it's confirmed.",
    },
    {
        id: "reschedule",
        category: "bookings",
        question: "Can I cancel or reschedule my booking?",
        answer:
            "Yes. Open My Bookings, select the appointment and choose cancel or reschedule. Please do this at least 24 hours before your slot.",
    },
    {
        id: "payment-methods",
        category: "payments",
        question: "What payment methods do you accept?",
        answer:
            "We accept M-Pesa, KCB Bank and cash at the salon. Your payment method is confirmed when services is offered ",
    },

    {
        id: "reset-password",
        category: "account",
        question: "How do I reset my password?",
        answer:
            "On the login page choose Forgot password, enter your email, and follow the reset link we send you. The link expires after 5 minutes.",
    },
];