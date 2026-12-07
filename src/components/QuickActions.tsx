import Link from "next/link";
import { ArrowRight, Compass, MapPinned, ShipWheel, Users } from "lucide-react";

const items = [
  { label: "Book a Tour", href: "/tours", icon: Compass },
  { label: "Book a Cab", href: "/cab-rental", icon: MapPinned },
  { label: "Book a Boat", href: "/boat-rides", icon: ShipWheel },
  { label: "Hire a Guide", href: "/tour-guides", icon: Users },
];

export function QuickActions() {
  return (
    <div className="mx-auto mt-6 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {items.map(({ label, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#fbbf24] hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff7ed] text-[#b91c1c]">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-base font-semibold text-slate-900">{label}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#b91c1c]" />
          </Link>
        ))}
      </div>
    </div>
  );
}
