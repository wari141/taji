"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { categories, faqs,  type HelpCategory } from "@/lib/data";
import FaqList from "@/app/components/help/FaqList"

export default function HelpCenter() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<HelpCategory | null>(null);
    const q = query.trim().toLowerCase();
    const filtered = faqs.filter(
        (f) =>
            (!category || f.category === category) &&
            (!q ||
                f.question.toLowerCase().includes(q) ||
                f.answer.toLowerCase().includes(q))
    );
    const isFiltered = Boolean(category || q);

    return (
        <>
            <form
                role="search"
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-2 rounded-2xl bg-[#F6EEFA] p-2 shadow-lg"
            >
                <Search className="ml-2 h-5 w-5 shrink-0 text-[#6b1a85]" />
                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for help..."
                    aria-label="Search for help"
                    className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-[#2a0a3d] outline-none placeholder:text-[#8a6a9a]"
                />
                <button
                    type="submit"
                    className="rounded-xl bg-[#4a1262] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#6b1a85] active:scale-[0.98]"
                >
                    Search
                </button>
            </form>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {categories.map(({ id, label, icon: Icon }) => {
                    const active = category === id;
                    return (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setCategory(active ? null : id)}
                            className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center text-sm font-medium transition ${
                                active
                                    ? "border-[#F5C16C] bg-[#4a1262] text-white"
                                    : "border-[#e6d3f0] bg-[#F6EEFA] text-[#2a0a3d] hover:border-[#6b1a85]"
                            }`}
                        >
                            <Icon
                                className={`h-7 w-7 ${active ? "text-[#F5C16C]" : "text-[#6b1a85]"}`}
                            />
                            <span>{label}</span>
                            <ArrowRight className="h-4 w-4 opacity-60" />
                        </button>
                    );
                })}
            </div>

            <section id="faq" className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-white">
                        Frequently Asked Questions
                    </h2>
                    {isFiltered && (
                        <button
                            type="button"
                            onClick={() => {
                                setQuery("");
                                setCategory(null);
                            }}
                            className="flex items-center gap-1 text-sm font-medium text-[#F5C16C] hover:underline"
                        >
                            View all FAQs <ArrowRight className="h-4 w-4" />
                        </button>
                    )}
                </div>

                <FaqList key={`${category}-${q}`} items={filtered} />
            </section>
        </>
    );
}