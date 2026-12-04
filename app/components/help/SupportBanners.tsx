import  {ArrowRight, Headset} from "lucide-react";

export default function SupportBanners() {
    return (
        <section className="flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[#4a162] to-[#6b1a85] p-5 sm:flex-row sm:items-center sm:justify-between">
           <div className="flex items-center gap-4">
              <Headset className="h-10 w-10 shrink-0 text-[#f5c16c]"/>

           <div className="">
           <h2 className="font-semibold text-white">Need more help?</h2>
           <p className="text-sm text-[#e9d5f5]">Our support team is ready to assist you.</p>
           </div>
           </div>
            <a href="#contact" className="inline_flex items-center justify-center gap-2 rounded-xl bg-[#f5c16c] px-5 py-2.5 text-sm font-semibold text-[#2a0a3d] transition hover:brightness-110 active:scale-[0.98]">
             Contact Support <ArrowRight className="h-4 w-4"/>
            </a>
           </section>
    )
}