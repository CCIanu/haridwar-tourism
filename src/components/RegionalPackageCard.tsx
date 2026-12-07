import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import type { RegionalTourPackage } from "@/lib/regional-data";

export function RegionalPackageCard({ packageItem }: { packageItem: RegionalTourPackage }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="relative h-52">
        <Image src={packageItem.image} alt={packageItem.title} fill className="object-cover" sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw" />
        <span className="absolute left-3 top-3 rounded-md bg-white px-3 py-1 text-xs font-semibold text-[#9a3412]">Sample itinerary</span>
      </div>
      <div className="p-5">
        <div className="text-xs font-semibold uppercase text-[#b91c1c]">{packageItem.state} · {packageItem.category}</div>
        <h3 className="mt-2 text-xl font-bold text-slate-900">{packageItem.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{packageItem.summary}</p>
        <div className="mt-4 grid gap-2 text-sm text-slate-600">
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#b91c1c]" />{packageItem.days} days · {packageItem.nights} nights</span>
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#b91c1c]" />{packageItem.destinations.join(" · ")}</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-sm font-semibold text-slate-800">{packageItem.startingPrice ? `From ₹${packageItem.startingPrice.toLocaleString("en-IN")}` : "Price on request"}</span>
          <Link href={`/packages/${packageItem.slug}`} className="inline-flex items-center gap-2 rounded-lg bg-[#b91c1c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#991b1b]">View package <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </article>
  );
}