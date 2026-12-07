// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
// import type { RegionalDestination, RegionalTourPackage } from "@/lib/regional-data";

// const states = [
//   "Uttar Pradesh",
//   "Rajasthan",
//   "Madhya Pradesh",
//   "Delhi",
//   "Himachal Pradesh",
//   "Punjab",
//   "Odisha",
// ];

// export function StateDestinationExplorer({ destinations, packages }: {
//   destinations: RegionalDestination[];
//   packages: RegionalTourPackage[];
// }) {
//   const [openState, setOpenState] = useState<string | null>(null);

//   return (
//     <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
//       <div className="mb-8 flex items-end justify-between gap-3">
//         <div>
//           <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Popular Destinations</p>
//           <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Our Services Beyond Uttarakhand</h2>
//           <p className="mt-3 max-w-2xl text-slate-600">Choose a state to see its destinations and available tour ideas.</p>
//         </div>
//         <Link href="/destinations" className="hidden text-sm font-semibold text-[#b91c1c] sm:inline-flex">Explore all destinations</Link>
//       </div>

//       <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//         {states.map((state) => {
//           const stateDestinations = destinations.filter((destination) => destination.state === state);
//           const statePackages = packages.filter((packageItem) => packageItem.state === state);
//           const isOpen = openState === state;

//           return (
//             <section key={state} className={`overflow-hidden rounded-xl border ${isOpen ? "border-[#b91c1c] bg-white sm:col-span-2 lg:col-span-3" : "border-slate-200 bg-white"}`}>
//               <button
//                 type="button"
//                 aria-expanded={isOpen}
//                 onClick={() => setOpenState(isOpen ? null : state)}
//                 className="flex min-h-20 w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b91c1c]"
//               >
//                 <span className="flex items-center gap-3">
//                   <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fff1f2] text-[#b91c1c]"><MapPin className="h-5 w-5" /></span>
//                   <span>
//                     <span className="block font-semibold text-slate-900">{state}</span>
//                     <span className="mt-1 block text-sm text-slate-500">{stateDestinations.length} {stateDestinations.length === 1 ? "place" : "places"} · {statePackages.length} {statePackages.length === 1 ? "tour idea" : "tour ideas"}</span>
//                   </span>
//                 </span>
//                 <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
//               </button>

//               {isOpen && (
//                 <div className="border-t border-slate-200 p-5 sm:p-6">
//                   <h3 className="text-lg font-bold text-slate-900">Places in {state}</h3>
//                   <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
//                     {stateDestinations.map((destination) => (
//                       <Link key={destination.id} href={`/destinations/${destination.slug}`} className="rounded-lg border border-slate-200 p-4 transition hover:border-[#b91c1c]">
//                         <span className="font-semibold text-slate-900">{destination.name}</span>
//                         <span className="mt-1 block line-clamp-2 text-sm leading-5 text-slate-600">{destination.attractions.slice(0, 3).join(" · ")}</span>
//                         <span className="mt-2 block text-xs text-slate-500">{destination.suggestedDuration}</span>
//                       </Link>
//                     ))}
//                   </div>

//                   <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
//                     <div><p className="text-xs font-semibold uppercase text-[#b91c1c]">Plan a trip</p><h3 className="mt-1 text-lg font-bold text-slate-900">Tour packages in {state}</h3></div>
//                     <Link href={`/destinations?state=${encodeURIComponent(state)}`} className="text-sm font-semibold text-[#b91c1c]">All {state} places <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
//                   </div>
//                   {statePackages.length ? (
//                     <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
//                       {statePackages.map((packageItem) => (
//                         <div key={packageItem.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
//                           <div>
//                             <Link href={`/packages/${packageItem.slug}`} className="font-semibold text-slate-900 hover:text-[#b91c1c]">{packageItem.title}</Link>
//                             <p className="mt-1 text-sm text-slate-600">{packageItem.days} days · {packageItem.destinations.join(" · ")} · {packageItem.startingPrice ? `From ₹${packageItem.startingPrice.toLocaleString("en-IN")}` : "Price on request"}</p>
//                           </div>
//                           <div className="flex shrink-0 gap-2">
//                             <Link href={`/packages/${packageItem.slug}`} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">Itinerary</Link>
//                             <Link href={`/booking/new?package=${packageItem.slug}`} className="rounded-lg bg-[#b91c1c] px-3 py-2 text-sm font-semibold text-white">Request booking</Link>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     <p className="mt-4 text-sm text-slate-600">No package is published for this state yet. <Link href="/contact?subject=custom-tour" className="font-semibold text-[#b91c1c] underline">Request a custom tour</Link>.</p>
//                   )}
//                 </div>
//               )}
//             </section>
//           );
//         })}
//       </div>
//       <Link href="/destinations" className="mt-5 inline-flex text-sm font-semibold text-[#b91c1c] sm:hidden">Explore all destinations <ArrowRight className="ml-1 h-4 w-4" /></Link>
//     </section>
//   );
// }





"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import type { RegionalDestination, RegionalTourPackage } from "@/lib/regional-data";

const states = [
  "Uttar Pradesh",
  "Rajasthan",
  "Madhya Pradesh",
  "Delhi",
  "Himachal Pradesh",
  "Punjab",
  "Odisha",
];

// Put these files in /public/images/states/
// (or swap in full https URLs and allow the host in next.config.js -> images.remotePatterns)
const stateImages: Record<string, string> = {
  "Uttar Pradesh": "/images/states/uttarPradesh.png",
  Rajasthan: "/images/states/rajasthan.png",
  "Madhya Pradesh": "/images/states/madhyaPradesh.png",
  Delhi: "/images/states/delhi.png",
  "Himachal Pradesh": "/images/states/himachalPradesh.png",
  Punjab: "/images/states/punjab.png",
  Odisha: "/images/states/odisha.png",
};

const FALLBACK_IMAGE = "/images/states/default.jpg";

export function StateDestinationExplorer({ destinations, packages }: {
  destinations: RegionalDestination[];
  packages: RegionalTourPackage[];
}) {
  const [openState, setOpenState] = useState<string | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Popular Destinations</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Our Services Beyond Uttarakhand</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Choose a state to see its destinations and available tour ideas.</p>
        </div>
        <Link href="/destinations" className="hidden text-sm font-semibold text-[#b91c1c] sm:inline-flex">Explore all destinations</Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {states.map((state) => {
          const stateDestinations = destinations.filter((destination) => destination.state === state);
          const statePackages = packages.filter((packageItem) => packageItem.state === state);
          const isOpen = openState === state;
          const imageSrc = stateImages[state] ?? FALLBACK_IMAGE;

          return (
            <section key={state} className={`overflow-hidden rounded-xl border ${isOpen ? "border-[#b91c1c] bg-white sm:col-span-2 lg:col-span-3" : "border-slate-200 bg-white"}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenState(isOpen ? null : state)}
                className={`group relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b91c1c] ${isOpen ? "h-52 sm:h-64" : "h-44"}`}
              >
                <Image
                  src={imageSrc}
                  alt=""
                  fill
                  sizes={isOpen ? "100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" aria-hidden="true" />

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/95 text-[#b91c1c]"><MapPin className="h-5 w-5" /></span>
                    <span>
                      <span className="block text-lg font-semibold text-white">{state}</span>
                      <span className="mt-0.5 block text-sm text-white/85">{stateDestinations.length} {stateDestinations.length === 1 ? "place" : "places"} · {statePackages.length} {statePackages.length === 1 ? "tour idea" : "tour ideas"}</span>
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-slate-700">
                    <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </span>
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-slate-200 p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-slate-900">Places in {state}</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {stateDestinations.map((destination) => (
                      <Link key={destination.id} href={`/destinations/${destination.slug}`} className="rounded-lg border border-slate-200 p-4 transition hover:border-[#b91c1c]">
                        <span className="font-semibold text-slate-900">{destination.name}</span>
                        <span className="mt-1 block line-clamp-2 text-sm leading-5 text-slate-600">{destination.attractions.slice(0, 3).join(" · ")}</span>
                        <span className="mt-2 block text-xs text-slate-500">{destination.suggestedDuration}</span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
                    <div><p className="text-xs font-semibold uppercase text-[#b91c1c]">Plan a trip</p><h3 className="mt-1 text-lg font-bold text-slate-900">Tour packages in {state}</h3></div>
                    <Link href={`/destinations?state=${encodeURIComponent(state)}`} className="text-sm font-semibold text-[#b91c1c]">All {state} places <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
                  </div>
                  {statePackages.length ? (
                    <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                      {statePackages.map((packageItem) => (
                        <div key={packageItem.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                          <div>
                            <Link href={`/packages/${packageItem.slug}`} className="font-semibold text-slate-900 hover:text-[#b91c1c]">{packageItem.title}</Link>
                            <p className="mt-1 text-sm text-slate-600">{packageItem.days} days · {packageItem.destinations.join(" · ")} · {packageItem.startingPrice ? `From ₹${packageItem.startingPrice.toLocaleString("en-IN")}` : "Price on request"}</p>
                          </div>
                          <div className="flex shrink-0 gap-2">
                            <Link href={`/packages/${packageItem.slug}`} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">Itinerary</Link>
                            <Link href={`/booking/new?package=${packageItem.slug}`} className="rounded-lg bg-[#b91c1c] px-3 py-2 text-sm font-semibold text-white">Request booking</Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-slate-600">No package is published for this state yet. <Link href="/contact?subject=custom-tour" className="font-semibold text-[#b91c1c] underline">Request a custom tour</Link>.</p>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
      <Link href="/destinations" className="mt-5 inline-flex text-sm font-semibold text-[#b91c1c] sm:hidden">Explore all destinations <ArrowRight className="ml-1 h-4 w-4" /></Link>
    </section>
  );
}