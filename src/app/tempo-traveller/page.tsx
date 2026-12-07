import { createPageMetadata } from "@/lib/seo";
import { tempoTravellers } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Tempo Traveller Rental in Varanasi",
  description: "Book 9, 12, 17, 20 and 26-seater tempo travellers for family trips, group visits and outstation routes.",
  path: "/tempo-traveller",
});

export default function TempoTravellerPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Tempo Traveller" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Tempo Traveller</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Comfortable group travel with AC tempo travellers</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {tempoTravellers.map((vehicle) => (
            <div key={vehicle.id} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xl font-semibold text-slate-900">{vehicle.name}</div>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <div>Seat capacity: {vehicle.seating}</div>
                <div>Luggage: {vehicle.luggage}</div>
                <div>AC: {vehicle.ac ? "Yes" : "No"}</div>
                <div>Vehicle type: {vehicle.vehicleType}</div>
              </div>
              <div className="mt-5 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                <div>Airport transfer: ₹{vehicle.airportTransferRate.toLocaleString("en-IN")}</div>
                <div>Local package: ₹{vehicle.localPackageRate.toLocaleString("en-IN")}</div>
                <div>Outstation: ₹{vehicle.outstationRate.toLocaleString("en-IN")}/day</div>
              </div>
              <button type="button" className="mt-5 rounded-full bg-[#b91c1c] px-4 py-2 text-sm font-medium text-white">Check Availability</button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
