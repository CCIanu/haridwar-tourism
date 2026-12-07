import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WaterExperienceJsonLd } from "@/components/WaterExperienceJsonLd";
import { WaterPackageCard } from "@/components/WaterPackageCard";
import { formatWaterPrice } from "@/lib/water-pricing";
import { waterDestinationNames } from "@/lib/water-destinations";
import type { WaterPackage } from "@/lib/water-package-types";

function packageRoot(waterPackage: WaterPackage) {
  return waterPackage.activityType === "boat-ride"
    ? "/boat-rides"
    : waterPackage.activityType === "river-rafting"
      ? "/river-rafting"
      : "/water-adventures";
}

export function WaterPackageDetail({ waterPackage, pagePath, relatedPackages = [] }: { waterPackage: WaterPackage; pagePath: string; relatedPackages?: WaterPackage[] }) {
  const root = packageRoot(waterPackage);
  const bookingQuery = new URLSearchParams({ destination: waterPackage.destination, service: waterPackage.slug });
  const bookingHref = `/booking/water?${bookingQuery.toString()}`;
  const confirmationState = waterPackage.verified
    ? waterPackage.availabilityStatus.replaceAll("-", " ")
    : "Service and operator details to be confirmed";

  return (
    <>
      <WaterExperienceJsonLd experience={waterPackage} pageUrl={pagePath} />
      <Breadcrumbs items={[{ label: root === "/boat-rides" ? "Boat rides" : root === "/river-rafting" ? "River rafting" : "Water adventures", href: root }, { label: waterDestinationNames[waterPackage.destination], href: `${root}/${waterPackage.destination}` }, { label: waterPackage.title }]} />
      <article className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-100">
            <Image src={waterPackage.image} alt={waterPackage.altText} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#9f3028]">{waterDestinationNames[waterPackage.destination]} · {confirmationState}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{waterPackage.title} in {waterDestinationNames[waterPackage.destination]}</h1>
            <p className="mt-4 leading-7 text-slate-600">{waterPackage.description}</p>
            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-slate-200 py-5 text-sm">
              <div><dt className="text-slate-500">Activity</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.activityType.replaceAll("-", " ")}</dd></div>
              <div><dt className="text-slate-500">Duration</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.duration}</dd></div>
              <div><dt className="text-slate-500">Participants</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.capacity}</dd></div>
              <div><dt className="text-slate-500">Boarding / meeting point</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.boardingPoint ?? waterPackage.meetingPoint ?? "To be confirmed"}</dd></div>
              <div className="col-span-2"><dt className="text-slate-500">Best time</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.bestTime}</dd></div>
              {waterPackage.availableSeasons.length > 0 && <div className="col-span-2"><dt className="text-slate-500">Season</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.availableSeasons.join(", ")}</dd></div>}
            </dl>
            <p className="mt-5 font-semibold text-slate-900">{formatWaterPrice(waterPackage)}</p>
            {waterPackage.priceFrom !== undefined && (!waterPackage.verified || !waterPackage.priceVerified) && <p className="mt-1 text-sm text-slate-600">Price to be confirmed at booking · {waterPackage.pricingUnit === "unconfirmed" ? "pricing unit not confirmed" : waterPackage.pricingUnit.replace("-", " ")}</p>}
            <p className="mt-3 text-sm leading-6 text-slate-600">Submitting an enquiry does not reserve a place. Confirm availability, operator, eligibility, local permissions, and final price before travel.</p>
            <Link href={bookingHref} className="mt-6 hidden min-h-12 w-fit items-center justify-center rounded-lg bg-[#9f3028] px-5 font-semibold text-white hover:bg-[#81251f] sm:inline-flex">Check availability and request booking</Link>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.72fr]">
          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-slate-900">Highlights</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">{waterPackage.highlights.map((highlight) => <li key={highlight} className="border-l-2 border-[#9f3028] py-1 pl-3 text-sm text-slate-700">{highlight}</li>)}</ul>
            </section>
            {waterPackage.itinerary.length > 0 && <section><h2 className="text-2xl font-bold text-slate-900">Route or itinerary</h2><ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700">{waterPackage.itinerary.map((stop) => <li key={stop}>{stop}</li>)}</ol></section>}
            {waterPackage.activityType === "river-rafting" && <section>
              <h2 className="text-2xl font-bold text-slate-900">Rafting trip details</h2>
              <dl className="mt-4 grid gap-4 border-y border-slate-200 py-5 text-sm sm:grid-cols-2">
                <div><dt className="text-slate-500">Stretch</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.rafting.stretch ?? "To be confirmed"}</dd></div>
                <div><dt className="text-slate-500">Distance</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.rafting.distanceKm !== undefined ? `${waterPackage.rafting.distanceKm} km` : "To be confirmed"}</dd></div>
                <div><dt className="text-slate-500">Difficulty</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.rafting.difficulty ?? "To be confirmed"}</dd></div>
                <div><dt className="text-slate-500">Minimum age</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.rafting.minAge !== undefined ? `${waterPackage.rafting.minAge}+` : "To be confirmed"}</dd></div>
                <div><dt className="text-slate-500">Weight limits</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.rafting.weightLimits ?? "To be confirmed"}</dd></div>
                <div><dt className="text-slate-500">Safety equipment</dt><dd className="mt-1 font-semibold text-slate-900">{waterPackage.rafting.safetyEquipment.length ? waterPackage.rafting.safetyEquipment.join(", ") : "To be confirmed by operator"}</dd></div>
              </dl>
            </section>}
            <section>
              <h2 className="text-2xl font-bold text-slate-900">Inclusions and exclusions</h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-2"><div><h3 className="font-semibold text-slate-900">Included</h3>{waterPackage.inclusions.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{waterPackage.inclusions.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mt-2 text-sm text-slate-600">Not provided; confirm before booking.</p>}</div><div><h3 className="font-semibold text-slate-900">Not included</h3>{waterPackage.exclusions.length ? <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{waterPackage.exclusions.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mt-2 text-sm text-slate-600">Not provided; confirm before booking.</p>}</div></div>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-slate-900">Requirements and safety</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">{waterPackage.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}{waterPackage.safetyInformation.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="mt-4 text-sm leading-6 text-slate-600">Operator: {waterPackage.operatorVerified && waterPackage.operatorName ? waterPackage.operatorName : "Not verified"}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Languages: {waterPackage.languages.length ? waterPackage.languages.join(", ") : "To be confirmed"}</p>
              <p className="mt-4 text-sm leading-6 text-slate-600">Cancellation: {waterPackage.cancellationPolicy}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Weather and water conditions: {waterPackage.weatherPolicy}</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
              {waterPackage.faq.length ? <dl className="mt-4 divide-y divide-slate-200">{waterPackage.faq.map((item) => <div key={item.question} className="py-4"><dt className="font-semibold text-slate-900">{item.question}</dt><dd className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</dd></div>)}</dl> : <p className="mt-3 text-sm text-slate-600">Ask the team to confirm service-specific details before booking.</p>}
            </section>
          </div>
          <aside className="h-fit border-y border-amber-300 bg-amber-50/70 p-5">
            <h2 className="text-lg font-bold text-slate-900">Enquiry, not a reservation</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700">{waterPackage.verified ? "Availability remains subject to confirmation." : "This package is an unverified placeholder. The operator, permits, price, route, season, participant eligibility, and safety requirements must be verified before it is offered."}</p>
            <Link href={`${root}/${waterPackage.destination}`} className="mt-5 inline-flex text-sm font-semibold text-[#9f3028] underline underline-offset-4">See {waterDestinationNames[waterPackage.destination]} listings</Link>
          </aside>
        </div>
        {relatedPackages.length > 0 && <section className="mt-12"><h2 className="text-2xl font-bold text-slate-900">Related packages</h2><div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{relatedPackages.slice(0, 3).map((related) => <WaterPackageCard key={`${related.destination}-${related.slug}`} waterPackage={related} />)}</div></section>}
      </article>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur sm:hidden"><Link href={bookingHref} className="flex min-h-12 items-center justify-center rounded-lg bg-[#9f3028] px-4 text-sm font-semibold text-white">Check availability</Link></div>
    </>
  );
}
