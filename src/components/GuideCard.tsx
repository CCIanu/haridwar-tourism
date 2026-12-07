import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Languages, Star } from "lucide-react";
import type { Guide } from "@/lib/data";

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <article className="rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-64 overflow-hidden rounded-2xl">
        <Image src={guide.image} alt={guide.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
        {guide.verified && (
          <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#166534]">
            <BadgeCheck className="h-3 w-3" />
            Verified
          </div>
        )}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-semibold text-slate-900">{guide.name}</h3>
          <div className="inline-flex items-center gap-1 rounded-full bg-[#fff7ed] px-2 py-1 text-xs font-semibold text-[#b45309]">
            <Star className="h-3.5 w-3.5 fill-current" />
            {guide.rating}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
          <Languages className="h-4 w-4 text-[#b91c1c]" />
          {guide.languages.join(" • ")}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
          <div>Experience: {guide.experience}</div>
          <div>Rate: ₹{guide.hourlyRate}/day</div>
        </div>

        <div className="mt-4 text-sm text-slate-600">Specialization: {guide.specialization.join(", ")}</div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-700">{guide.availability}</span>
          <Link href={`/tour-guides/${guide.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-4 py-2 text-sm font-medium text-white">
            Hire Guide
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
