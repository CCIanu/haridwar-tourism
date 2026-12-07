import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RegionalPackageDirectory } from "@/components/RegionalPackageDirectory";
import { createPageMetadata } from "@/lib/seo";
import { regionalTourPackages } from "@/lib/regional-data";

export const metadata = createPageMetadata({
  title: "Regional Tour Packages",
  description: "Explore sample pilgrimage, heritage, hill station and nature tour itineraries across India. All are enquiry-only until confirmed.",
  path: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Tour Packages" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase text-[#b91c1c]">Regional travel ideas</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Tour packages by region</h1>
        <p className="mt-4 max-w-3xl text-slate-600">These sample routes are not guaranteed departures. Prices, accommodation, transport, permits and access are confirmed only in a written offer.</p>
        <div className="mt-8"><RegionalPackageDirectory packages={regionalTourPackages} /></div>
      </section>
    </>
  );
}