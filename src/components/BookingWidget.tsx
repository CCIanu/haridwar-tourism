"use client";

import { useState } from "react";
import { ArrowRight, ShipWheel, Users, CarFront, Compass } from "lucide-react";

const tabs = [
  { id: "tours", label: "Tours", icon: Compass },
  { id: "cabs", label: "Cabs", icon: CarFront },
  { id: "boats", label: "Boats", icon: ShipWheel },
  { id: "guides", label: "Guides", icon: Users },
] as const;

export function BookingWidget() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("tours");

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_24px_50px_rgba(15,23,42,0.10)] sm:p-6">
      <div className="flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
              activeTab === id ? "bg-[#b91c1c] text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            aria-pressed={activeTab === id}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {activeTab === "tours" && (
          <>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Destination</span><input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none ring-0 focus:border-[#b91c1c]" placeholder="Varanasi / Sarnath" /></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Travel Date</span><input type="date" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" /></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Travellers</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>2 Adults</option><option>4 Adults</option><option>Family</option><option>Group</option></select></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Duration</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>1 Day</option><option>2 Days / 1 Night</option><option>3 Days / 2 Nights</option></select></label>
            <button type="button" className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#991b1b]">
              Get My Travel Plan
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}

        {activeTab === "cabs" && (
          <>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Pickup</span><input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" placeholder="Varanasi Airport" /></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Drop</span><input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" placeholder="Hotel / Station" /></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Date</span><input type="date" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" /></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Passengers</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>2</option><option>4</option><option>6</option><option>7</option></select></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Vehicle</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>Swift Dzire</option><option>Innova</option><option>Tempo Traveller</option><option>Urbania</option></select></label>
          </>
        )}

        {activeTab === "boats" && (
          <>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Date</span><input type="date" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" /></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Time</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>Sunrise</option><option>Sunset</option><option>Evening</option></select></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Passengers</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>2</option><option>4</option><option>6</option><option>8</option></select></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Boat Type</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>Private Boat</option><option>Family Boat</option><option>Premium Boat</option><option>Photography Ride</option></select></label>
            <button type="button" className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#991b1b]">
              Get My Travel Plan
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}

        {activeTab === "guides" && (
          <>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Date</span><input type="date" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" /></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Language</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>English</option><option>Hindi</option><option>French</option><option>Japanese</option></select></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Duration</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>2 Hours</option><option>4 Hours</option><option>Full Day</option></select></label>
            <label className="flex flex-col gap-2 text-sm text-slate-600"><span>People</span><select className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]"><option>2</option><option>4</option><option>6</option><option>Group</option></select></label>
            <button type="button" className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#991b1b]">
              Get My Travel Plan
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
