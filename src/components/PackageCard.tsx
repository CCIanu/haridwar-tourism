import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, MapPin, Star } from "lucide-react";
import { buildTripMessage } from "@/lib/whatsapp";
import type { TourPackage } from "@/lib/data";

export function PackageCard({ packageItem }: { packageItem: TourPackage }) {
  return (
    <article className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-56 overflow-hidden">
        <Image src={packageItem.image} alt={packageItem.title} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
        <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#b91c1c]">{packageItem.badge}</div>
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-xl font-semibold text-slate-900">{packageItem.title}</div>
          <div className="inline-flex items-center gap-1 rounded-full bg-[#fff7ed] px-2 py-1 text-xs font-semibold text-[#b45309]">
            <Star className="h-3.5 w-3.5 fill-current" />
            {packageItem.rating}
          </div>
        </div>

        <div className="mb-3 flex items-center gap-2 text-sm text-slate-600">
          <MapPin className="h-4 w-4 text-[#b91c1c]" />
          {packageItem.destination.join(" • ")}
        </div>

        <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
          <span>{packageItem.duration}</span>
          <span className="font-semibold text-slate-900">From ₹{packageItem.priceFrom.toLocaleString("en-IN")}</span>
        </div>

        <ul className="space-y-2 text-sm text-slate-600">
          {packageItem.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-[#16a34a]" />{item}</li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={`/tours/${packageItem.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-4 py-2 text-sm font-medium text-white">
            View Details
          </Link>
          <a href={buildTripMessage(packageItem.title)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700">
            Enquire Now
          </a>
          <a href={buildTripMessage(packageItem.title)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#25D366] bg-[#ecfdf5] px-4 py-2 text-sm font-medium text-[#166534]">
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
