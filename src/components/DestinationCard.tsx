import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { tourPackages, type Destination } from "@/lib/data";
import { getPackagesForDestination, type RegionalDestination } from "@/lib/regional-data";

export function DestinationCard({ destination }: { destination: Destination | RegionalDestination }) {
  const state = "state" in destination ? destination.state : "Uttar Pradesh";
  const regionalPackages = "state" in destination ? getPackagesForDestination(destination) : [];
  const legacyPackages = tourPackages.filter((item) => item.destination.some((name) => name.toLowerCase() === destination.name.toLowerCase()));
  const packageCount = regionalPackages.length + legacyPackages.length;
  const configuredPrices = [...regionalPackages.map((item) => item.startingPrice), ...legacyPackages.map((item) => item.priceFrom)]
    .filter((price): price is number => typeof price === "number" && Number.isFinite(price) && price > 0);
  const startingPrice = configuredPrices.length ? Math.min(...configuredPrices) : undefined;
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-56">
        <Image src={destination.image} alt={destination.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
      </div>

      <div className="p-5">
        <div className="mb-2 text-xs font-semibold uppercase text-[#b91c1c]">{state} · {destination.subtitle}</div>
        <h3 className="text-2xl font-semibold text-slate-900">{destination.name}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{destination.description}</p>
        <p className="mt-3 line-clamp-1 text-xs text-slate-500">{destination.attractions.slice(0, 3).join(" · ")}</p>
        {startingPrice !== undefined && <p className="mt-2 text-sm font-semibold text-slate-800">From ₹{startingPrice.toLocaleString("en-IN")}</p>}
        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm text-slate-500">{destination.suggestedDuration}<span className="block text-xs">{packageCount} packages</span></span>
          <Link href={`/destinations/${destination.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-4 py-2 text-sm font-medium text-white">
            Explore Destination
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
