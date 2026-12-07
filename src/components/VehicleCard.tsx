import Image from "next/image";
import Link from "next/link";
import { Users, Luggage, Fuel, ArrowRight } from "lucide-react";
import type { Vehicle } from "@/lib/data";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-52">
        <Image src={vehicle.image} alt={vehicle.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-slate-900">{vehicle.name}</h3>
          {vehicle.popular && <span className="rounded-full bg-[#fff7ed] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#b45309]">Popular</span>}
        </div>

        <div className="mb-4 flex flex-wrap gap-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1"><Users className="h-4 w-4" />{vehicle.seating} seats</span>
          <span className="inline-flex items-center gap-1"><Luggage className="h-4 w-4" />{vehicle.luggage}</span>
          <span className="inline-flex items-center gap-1"><Fuel className="h-4 w-4" />{vehicle.fuel}</span>
        </div>

        <div className="mb-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
          <div className="font-semibold text-slate-900">From ₹{vehicle.cityRate.toLocaleString("en-IN")}</div>
          <div>Airport: ₹{vehicle.airportRate.toLocaleString("en-IN")}</div>
        </div>

        <ul className="mb-5 space-y-1 text-sm text-slate-600">
          {vehicle.features.map((feature) => (
            <li key={feature}>• {feature}</li>
          ))}
        </ul>

        <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-4 py-2.5 text-sm font-medium text-white">
          Request This Cab
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
