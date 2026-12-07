import { createPageMetadata } from "@/lib/seo";
import { tourPackages } from "@/lib/data";
import { PackageCard } from "@/components/PackageCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { regionalTourPackages } from "@/lib/regional-data";
import { RegionalPackageCard } from "@/components/RegionalPackageCard";
import Link from "next/link";

export const metadata = createPageMetadata({
  title: "Tour Packages Across India",
  description: "Browse Varanasi trips and sample pilgrimage, heritage, hill station and nature itineraries across India.",
  path: "/tours",
});

export default async function ToursPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const categoryKey = category?.toLowerCase();
  const regionalItems = categoryKey ? regionalTourPackages.filter((item) => item.category.toLowerCase().includes(categoryKey)) : regionalTourPackages;
  const existingItems = categoryKey ? tourPackages.filter((item) => item.category.some((value) => value.toLowerCase().includes(categoryKey))) : tourPackages;
  return (
    <>
      <Breadcrumbs items={[{ label: "Tours" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Tour Packages</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Tour packages and travel ideas</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">Explore existing Varanasi tours and indicative regional itineraries. Sample routes are enquiry-only; price and service availability must be confirmed.</p>
        </div>

        <div className="mb-12 grid gap-3 border-y border-slate-200 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {[["Pilgrimage", "pilgrimage"], ["Heritage", "heritage"], ["Hill station", "hill"], ["Wildlife and nature", "nature"]].map(([label, value]) => (
            <a key={value} href={`/tours?category=${value}`} className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:border-[#b91c1c]">{label} tours</a>
          ))}
          <Link href="/contact?subject=custom-tour" className="rounded-lg bg-[#b91c1c] px-4 py-3 text-sm font-semibold text-white">Request a custom tour</Link>
          <Link href="/packages" className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 hover:border-[#b91c1c]">View all regional packages</Link>
        </div>

        <h2 className="mb-5 text-2xl font-bold text-slate-900">Regional itinerary ideas</h2>
        <div className="mb-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {regionalItems.map((tour) => <RegionalPackageCard key={tour.id} packageItem={tour} />)}
          {regionalItems.length === 0 && <p className="text-slate-600">No regional packages match this category.</p>}
        </div>
        <h2 className="mb-5 text-2xl font-bold text-slate-900">Existing Varanasi and Uttarakhand tours</h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {existingItems.map((tour) => (
            <PackageCard key={tour.id} packageItem={tour} />
          ))}
          {existingItems.length === 0 && <p className="text-slate-600">No existing packages match this category.</p>}
        </div>
      </section>
    </>
  );
}
