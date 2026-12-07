import Link from "next/link";
import { PackageCard } from "@/components/PackageCard";
import { tourPackages } from "@/lib/data";

export function PackageSection({ title = "Popular Tour Packages", count = 6 }: { title?: string; count?: number }) {
  const packages = tourPackages.slice(0, count);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Tour Packages</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
        </div>
        <Link href="/tours" className="hidden text-sm font-semibold text-[#b91c1c] sm:inline-flex">View all tours</Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((item) => (
          <PackageCard key={item.id} packageItem={item} />
        ))}
      </div>
    </section>
  );
}
