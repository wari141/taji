"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/data";

export default function FaqList({ items }: { items: Faq[] }) {
    const [openId, setOpenId] = useState<string | null>(null);

    if (items.length === 0) {
        return (
            <p className="rounded-xl bg-[#F6EEFA] p-4 text-sm text-[#4a1262]">
                No answers found. Try different keywords or contact support below.
            </p>
        );
    }

    return (
        <ul className="space-y-2">
            {items.map((faq) => {
                const open = openId === faq.id;
                return (
                    <li
                        key={faq.id}
                        className="overflow-hidden rounded-xl border border-[#e6d3f0] bg-[#F6EEFA]"
                    >
                        <h3>
                            <button
                                type="button"
                                aria-expanded={open}
                                aria-controls={`faq-${faq.id}`}
                                onClick={() => setOpenId(open ? null : faq.id)}
                                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-[#2a0a3d]"
                            >
                                {faq.question}
                                <ChevronDown
                                    className={`h-4 w-4 shrink-0 transition-transform ${
                                        open ? "rotate-180" : ""
                                    }`}
                                />
                            </button>
                        </h3>
                        {open && (
                            <p
                                id={`faq-${faq.id}`}
                                className="px-4 pb-4 text-sm text-[#5b3a6e]"
                            >
                                {faq.answer}
                            </p>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}