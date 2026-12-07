import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, MapPinned, Users } from "lucide-react";
import type { BoatExperience } from "@/lib/data";
import { waterDestinationNames } from "@/lib/water-destinations";
import { formatWaterPrice } from "@/lib/water-pricing";

export function BoatCard({ boat, bookingSelection }: { boat: BoatExperience; bookingSelection?: { date?: string; adults?: number; children?: number } }) {
  const detailHref = `/boat-rides/${boat.destination}/${boat.slug}`;
  const enquiryParams = new URLSearchParams({ service: boat.slug });
  if (bookingSelection?.date) enquiryParams.set("date", bookingSelection.date);
  if (bookingSelection?.adults) enquiryParams.set("adults", String(bookingSelection.adults));
  if (bookingSelection?.children !== undefined) enquiryParams.set("children", String(bookingSelection.children));
  const enquiryHref = `/booking/water?${enquiryParams.toString()}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <Link href={detailHref} className="relative block aspect-[16/10] overflow-hidden bg-slate-100" aria-label={`View ${boat.title} details`}>
        <Image src={boat.image} alt={boat.altText} fill className="object-cover transition-transform duration-300 hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 50vw" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#9f3028]">{waterDestinationNames[boat.destination]} · Enquiry only</p>
        <h2 className="mt-2 text-xl font-semibold text-slate-900">
          <Link href={detailHref} className="hover:text-[#9f3028]">{boat.title}</Link>
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{boat.shortDescription}</p>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2"><Clock3 className="h-4 w-4 shrink-0 text-[#9f3028]" /><dd>{boat.duration}</dd></div>
          <div className="flex items-center gap-2"><Users className="h-4 w-4 shrink-0 text-[#9f3028]" /><dd>{boat.capacity}</dd></div>
          <div className="col-span-2 text-slate-600">Best time: {boat.bestTime}</div>
          <div className="col-span-2 flex items-center gap-2"><MapPinned className="h-4 w-4 shrink-0 text-[#9f3028]" /><dd>{boat.boardingPoint ?? boat.meetingPoint}</dd></div>
        </dl>

        <div className="mt-4 border-t border-slate-100 pt-4">
          <p className="font-semibold text-slate-900">
            {formatWaterPrice(boat)}
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">The submitted starting amount stays unpublished until its unit and final price are confirmed.</p>
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link href={detailHref} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50">
            View details <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href={enquiryHref} className="inline-flex min-h-10 items-center rounded-lg bg-[#9f3028] px-3 text-sm font-semibold text-white hover:bg-[#81251f]">
            Check availability
          </Link>
        </div>
      </div>
    </article>
  );
}
