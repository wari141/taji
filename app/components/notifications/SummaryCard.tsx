import type { NotificationItem} from "@/lib/notification-type";

export default  function SummaryCard({items}: {items: NotificationItem[]}) {
    const count = (test: (i: NotificationItem) => boolean) => 
    items.filter(test).length;
    
    const stats = [
        {label: "unread", value: count((i) => !i.read)} ,
        { label: "Bookings",
            value: count((i) => i.type === "BOOKING"  || i.type === "REMINDER"),
        },{label: "Offers", value: count((i) => i.type === "OFFER")},
        {
            label: "System",
            value: count((i) => i.type === "INFO" || i.type === "APPRECIATION"),
        }
        
    ]
    return (
        <section
            aria-label="Notification Summary"
            className="rounded-2xl border border-[#e6d3f0] bg-[#f6eefa] p-4">
            <h2 className="mb-3 font-semibold text-[#2a03ad]">Summary</h2>
            <div className="grid grid-cols-2 gap-2">
                <div className="col-span-2 rounded-lg bg-white p-3">
                    <p className="text-xs text-[#5b3a6e]">Total</p>
                    <p className="text-2xl font-semibold text-[#2a0a3d]">{items.length}</p>
                </div>
                {stats.map(({label, value}) => (
                    <div key={label}
                        className="rounded-lg bg-white p-3">
                        <p className="text-xs text-[#5b3a5e] ">{label}</p>
                        <p className="text-xl font-semibold text-[#2a0a3d]">{value}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}