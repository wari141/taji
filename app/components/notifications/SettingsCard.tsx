"use client";

import {useActionState} from "react";
import {savePreferences, type PrefsState} from "@/actions/notifications";
import type {NotificationPrefs} from "@/lib/notification-type";

const options: {name: keyof NotificationPrefs; label:string}[] = [
    {name: "bookingUpdates", label: "Booking updates"},
    {name: "promotions", label: "Promotions and offers"},
    {name: "generalAlerts", label: "General alerts"},
    {name: "email", label: "Email Nottifications"},
]

export default function SettingsCard({
    prefs,}: {prefs: NotificationPrefs}) {
    const  [state, formAction, pending] = useActionState<PrefsState,FormData>(
        savePreferences, {}
    );
    return (
        <form
            action={formAction}
            className="rounded-2xl border border-[#e6d3f0] bg-[#f6eefa] p-4">
            <h2 className="font-semibold text-[#2a0a3d">Notification Settings</h2>
            <p className="mb-2 text-xs text-[#5b3a6e]">Choose what you want to receive notification from</p>

            {
                options.map(({name,label}) => (
                    <label key={name} className="flex cursor-pointer items-center justify-between py-2 text-sm text-[#2a0a3d]">
                        {label}
                        <input 
                            name={name}
                            defaultChecked={prefs[name]}
                            type="checkbox" className="peer sr-only"/>
                        <span
                            aria-hidden="true"
                            className="relative h-5 w-9 rounded-full bg-[#c9bd86] transition peer-checked:bg-[#6b1a85] pee-focus-visible:ring-2 peer-focus-visible:ring-[#7f77dd] after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-4 "/>
                        
                    </label>
                ))
            }
            {state.error &&(
                <p role="alert" className="mt-2 text-sm text-red-600">{state.error}</p>
            )}
            {state.success && (
                <p role="status" className="mt-2 text-2 text-sm text-green-700"> ✓ {state.success}</p>
            )}
            <button
                type="submit"
                disabled={pending}
                className="mt-3 w-full rounded-xl bg-[#4a1262] py-2 text-sm font-semibold text-white transition hover:bg-[#6b1a85] disabled:cursor-not-allowed disabled:opacity-50">
                {pending ? "Saving..." : "Save settings"}
            </button>
        </form>
    )
}