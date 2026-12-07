import { createPageMetadata } from "@/lib/seo";
import { vehicles } from "@/lib/data";
import { VehicleCard } from "@/components/VehicleCard";
import { CabCalculator } from "@/components/CabCalculator";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Varanasi Cab Rental & Airport Taxi",
  description: "Book reliable Varanasi airport cabs, local taxi service and outstation rides with local drivers and transparent fares.",
  path: "/cab-rental",
});

export default function CabRentalPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Cab Rental" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Cab Rental</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Private cabs for airport, local and outstation trips</h1>
        </div>

        <CabCalculator />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>
    </>
  );
}
