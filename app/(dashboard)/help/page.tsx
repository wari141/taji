import Image from "next/image";
import HelpCenter from "@/app/components/help/HelpCenter";
import {auth} from "@/lib/auth"
import SupportBanners from "@/app/components/help/SupportBanners";
import ContactSection from "@/app/components/help/ContactSection";


export default async function Help() {
    const session = await auth();
    return (
        <div className="mx-auto max-w-5xl space-y-6 px-4 pb-10">
            {/* Hero */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2a0a3d] via-[#4a1262] to-[#6b1a85] px-6 py-10 md:px-12 md:py-14">
                <div className="relative z-10 max-w-md">
                    <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                        How can we
                        <br />
                        <span className="font-serif italic text-[#F5C16C]">help</span> you?
                    </h1>
                    <p className="mt-4 text-sm italic text-[#E9D5F5] md:text-base">
                        We&apos;re here for you, always.
                    </p>
                </div>

                <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block">

                </div>


                <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#D946EF]/20 blur-3xl" />
            </section>
            <HelpCenter />
            <SupportBanners/>
            <ContactSection
                defaultName={session?.user?.name ?? ""}
                defaultEmail={session?.user?.email ?? ""}
            />
        </div>
    );
}