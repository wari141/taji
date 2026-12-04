"use client";

import {useActionState} from "react";
import {Mail, MessageCircle, Phone} from "lucide-react";

import {sendSupportMessage} from "@/actions/support";
import {Contact} from "resend";

const contacts = [
    {
        label: "Chat on WhatsApp",
        sub: "Quick response",
        href: "https://wa.me/254116201844",
        icon: MessageCircle,
    },
    {
        label: "Call us",
        sub: "+254 116 201 844",
        href: "tel:+254116201844",
        icon: Phone,
    },
    {
        label: "Email Us",
        sub: "wariarifrank@gmail.com",
        href: "mailto:wariarifrancis@gmail.com",
        icon: Mail,
    }
];

const fieldClass =
    "w-full rounded-lg border border-[#e6d3f0] bg-white px-3 py-2 text-sm text-[#2a0a3d] outline-none placeholder:text-[#8a6a9a] focus:border-[#6b1a85]";

export default function ContactSection({
    defaultName = "",
    defaultEmail = "",
                                       } : {
    defaultName?: string;
    defaultEmail?: string;
}) {
    const [state, formAction, pending] = useActionState(sendSupportMessage, {});
    
    return (
        <section id="contact" className="scroll-mt-6 space-y-3">
            <h2 className="text-xl font-bold text-white">Contact Us</h2>
            
            <div className="grid gap-4 md:grid-cols-2">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
                    {
                        contacts.map(({label, sub, href, icon: Icon}) => (
                            <a
                                key={label}
                                href="href"
                                target={href.startsWith("http") ? "_blank" : undefined}
                                rel="noopener noreferrer"
                                className="flex flex-col items-center gap-1 rounded-2xl border border-[#e6d3f0] bg-[#f6eefa] p-4 text-center transition hover:border-[#6b1a85]">
                                <Icon className="h-7 w-7 text-[#6b1a85]"/>
                                <span className="text-sm font-semibold text-[#2a0a3d]">
                                    {label}
                                </span>
                                <span className="break-all text-xs text-[#5b3a6e]">{sub}</span>

                            </a>
                        ))
                    }
                </div>
                <form
                    action={formAction}
                    className="space-y-3 rounded-2xl border border-[#e6d3f0] bg-[#f6eefa] p-4">
                    <h3 className="font-semibold text-[#2a0a3d]">Send us a message</h3>
                    <input
                        name="name"
                        defaultValue={defaultName}
                        placeholder = "Your Name"
                        arial-label = "Your Name"
                        required
                        className={fieldClass}/>
                    <input
                        name="email"
                        type="email"
                        defaultValue={defaultEmail}
                        placeholder = "Your Email"
                        aria-label="Your Email"
                        required
                        className={fieldClass}/>

                    <textarea
                        name="message"
                        rows={4}
                        placeholder="Your Message"
                        aria-label="Your Message"
                        required
                        minLength={5}
                        maxLength={500}
                        className={fieldClass}/>
                    {state.error && (
                        <p role={"alert"} className="text-sm text-red-600">
                            {state.error}
                        </p>
                    )}
                    {state.success && (
                        <p role="status" className="text-sm text-green-700">
                            ✓ {state.success}   
                        </p>
                    )}
                    <button
                        type="submit"
                        disabled={pending}
                        className="w-full rounded-xl bg-[#4a1262] py-2.5 text-sm font-semibolde text-white transition hover:bg-[#6b1a85] disabled:cursor-not-allowed disabled:opacity-50">
                        {pending ? "sending...." : "Send Message"}
                    </button>
                </form>
            </div>
        </section>
    )
}