import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPinned, Users } from "lucide-react";
import { formatWaterPrice } from "@/lib/water-pricing";
import { waterDestinationNames } from "@/lib/water-destinations";
import type { WaterPackage } from "@/lib/water-package-types";

function packagePath(waterPackage: WaterPackage) {
  const root = waterPackage.activityType === "boat-ride"
    ? "/boat-rides"
    : waterPackage.activityType === "river-rafting"
      ? "/river-rafting"
      : "/water-adventures";
  return `${root}/${waterPackage.destination}/${waterPackage.slug}`;
}

export function WaterPackageCard({ waterPackage, selection }: { waterPackage: WaterPackage; selection?: { date?: string; adults?: number; children?: number } }) {
  const detailsHref = packagePath(waterPackage);
  const bookingQuery = new URLSearchParams({ destination: waterPackage.destination, service: waterPackage.slug });
  if (selection?.date) bookingQuery.set("date", selection.date);
  if (selection?.adults) bookingQuery.set("adults", String(selection.adults));
  if (selection?.children !== undefined) bookingQuery.set("children", String(selection.children));
  const bookingHref = `/booking/water?${bookingQuery.toString()}`;
  const listedAvailability = waterPackage.verified
    ? waterPackage.availabilityStatus.replaceAll("-", " ")
    : "Service details to be confirmed";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <Link href={detailsHref} className="relative block aspect-[16/10] overflow-hidden bg-slate-100" aria-label={`View ${waterPackage.title} details`}>
        <Image src={waterPackage.image} alt={waterPackage.altText} fill className="object-cover transition-transform duration-300 hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 50vw" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#9f3028]">{waterDestinationNames[waterPackage.destination]} · {listedAvailability}</p>
        <h2 className="mt-2 text-xl font-semibold text-slate-900"><Link href={detailsHref} className="hover:text-[#81251f]">{waterPackage.title}</Link></h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{waterPackage.shortDescription}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2"><Clock3 className="h-4 w-4 shrink-0 text-[#9f3028]" /><dd>{waterPackage.duration}</dd></div>
          <div className="flex items-center gap-2"><Users className="h-4 w-4 shrink-0 text-[#9f3028]" /><dd>{waterPackage.capacity}</dd></div>
          <div className="col-span-2 flex items-center gap-2"><MapPinned className="h-4 w-4 shrink-0 text-[#9f3028]" /><dd>{waterPackage.boardingPoint ?? waterPackage.meetingPoint ?? "Meeting point to be confirmed"}</dd></div>
          <div className="col-span-2">Best time: {waterPackage.bestTime}</div>
          {waterPackage.availableSeasons.length > 0 && <div className="col-span-2">Season: {waterPackage.availableSeasons.join(", ")}</div>}
        </dl>
        <ul className="mt-4 space-y-1 text-sm leading-5 text-slate-600">{waterPackage.highlights.slice(0, 3).map((highlight) => <li key={highlight}>• {highlight}</li>)}</ul>
        <div className="mt-4 border-t border-slate-100 pt-4">
          <p className="font-semibold text-slate-900">{formatWaterPrice(waterPackage)}</p>
          {waterPackage.priceFrom !== undefined && (!waterPackage.verified || !waterPackage.priceVerified) && <p className="mt-1 text-xs text-slate-500">Price to be confirmed at booking{waterPackage.pricingUnit !== "unconfirmed" ? ` · ${waterPackage.pricingUnit.replace("-", " ")}` : " · pricing unit not confirmed"}</p>}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link href={detailsHref} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">View details <ArrowRight className="h-4 w-4" /></Link>
          <Link href={bookingHref} className="inline-flex min-h-10 items-center rounded-lg border border-[#9f3028] px-3 text-sm font-semibold text-[#9f3028] hover:bg-red-50">Check availability</Link>
          <Link href={bookingHref} className="inline-flex min-h-10 items-center rounded-lg bg-[#9f3028] px-3 text-sm font-semibold text-white hover:bg-[#81251f]">Book now</Link>
        </div>
      </div>
    </article>
  );
}
