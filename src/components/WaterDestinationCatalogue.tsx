import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WaterPackageExplorer } from "@/components/WaterPackageExplorer";
import { waterDestinationNames } from "@/lib/water-destinations";
import type { WaterDestination, WaterPackage } from "@/lib/water-package-types";

export function WaterDestinationCatalogue({ destination, root, packages, description }: { destination: WaterDestination; root: string; packages: WaterPackage[]; description: string }) {
  const destinationName = waterDestinationNames[destination];
  const image = packages[0]?.image ?? "/images/tours/haridwar-rishikesh.png";
  const imageAlt = packages[0]?.altText ?? `${destinationName} water experience information`;

  return (
    <>
      <Breadcrumbs items={[{ label: root === "/boat-rides" ? "Boat rides" : root === "/river-rafting" ? "River rafting" : "Water adventures", href: root }, { label: destinationName }]} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 pt-8 sm:px-6 md:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#9f3028]">{root === "/boat-rides" ? "Boat rides" : root === "/river-rafting" ? "River rafting" : "Water experiences"} · {destinationName}</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">{destinationName} water experiences</h1>
          <p className="mt-4 max-w-xl leading-7 text-slate-600">{description}</p>
          <Link href={root} className="mt-6 inline-flex min-h-11 w-fit items-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800">Browse all destinations</Link>
        </div>
        <div className="relative min-h-64 overflow-hidden rounded-xl bg-slate-100 md:min-h-80"><Image src={image} alt={imageAlt} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 45vw" /></div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        {packages.length ? <WaterPackageExplorer packages={packages} /> : <div className="border-y border-slate-200 py-14 text-center"><h2 className="text-xl font-semibold text-slate-900">No verified services are currently listed</h2><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">We do not assume activity availability in this destination. Contact the team to ask about current local services.</p></div>}
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"><p className="max-w-3xl border-t border-slate-200 pt-6 text-sm leading-6 text-slate-600">Listings marked as enquiries are placeholders, not confirmed departures. Verify the operator, permissions, route, participant limits, safety requirements, current conditions, and final price before booking.</p></section>
    </>
  );
}
