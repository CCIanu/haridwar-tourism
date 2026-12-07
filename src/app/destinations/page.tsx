import { createPageMetadata } from "@/lib/seo";
import { destinationCatalog } from "@/lib/regional-data";
import { DestinationDirectory } from "@/components/DestinationDirectory";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Destinations Across India",
  description: "Explore pilgrimage, heritage, hill station and nature destinations across Uttar Pradesh, Rajasthan, Madhya Pradesh, Delhi, Himachal Pradesh, Punjab and Odisha.",
  path: "/destinations",
});

export default async function DestinationsPage({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  const { state } = await searchParams;
  const initialState = state && destinationCatalog.some((destination) => destination.state === state) ? state : "All states";
  return (
    <>
      <Breadcrumbs items={[{ label: "Destinations" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Destinations</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Explore destinations by state</h1>
          <p className="mt-3 max-w-3xl text-slate-600">Browse regional travel ideas across seven states and regions. Routes, services and availability are confirmed individually after an enquiry.</p>
        </div>
        <DestinationDirectory destinations={destinationCatalog} initialState={initialState} />
      </section>
    </>
  );
}
