import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { getPublicBoatExperiences } from "@/lib/water-experiences";
import { WaterPackageExplorer } from "@/components/WaterPackageExplorer";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Boat Rides Across Destinations | Compare Ride Enquiries",
  description: "Explore boat ride enquiries in Varanasi, Prayagraj, Ayodhya, Haridwar, and other listed destinations. Verify operators, permissions, prices, and availability before travel.",
  path: "/boat-rides",
});

export default function BoatRidesPage() {
  const publicExperiences = getPublicBoatExperiences();

  return (
    <>
      <Breadcrumbs items={[{ label: "Boat Rides" }]} />
      <section className="border-b border-slate-200 bg-[linear-gradient(115deg,#f1f7f5_0%,#fffdf8_58%,#f7eee7_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#9f3028]">Boat rides · Multi-destination</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900">Compare boat ride enquiries</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">Choose a destination and compare the ride requests listed there. Every regional placeholder remains on-request until the operator, permissions, route, price, and availability are confirmed.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <WaterPackageExplorer packages={publicExperiences} />
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl border-t border-slate-200 pt-8">
          <h2 className="text-2xl font-bold text-slate-900">Boat ride questions</h2>
          <dl className="mt-4 divide-y divide-slate-200">
            <div className="py-4"><dt className="font-semibold text-slate-900">Does an enquiry confirm a boat or departure?</dt><dd className="mt-2 text-sm leading-6 text-slate-600">No. The request awaits review and operator confirmation; no place is reserved by submitting the form.</dd></div>
            <div className="py-4"><dt className="font-semibold text-slate-900">Why is a price not shown?</dt><dd className="mt-2 text-sm leading-6 text-slate-600">The supplied draft amounts do not identify a confirmed per-person, per-boat, or per-group unit. They stay unpublished until the business verifies the price and its unit.</dd></div>
            <div className="py-4"><dt className="font-semibold text-slate-900">Can children join a ride?</dt><dd className="mt-2 text-sm leading-6 text-slate-600">Child eligibility and suitable equipment have not been verified. Ask the operator to confirm age requirements and safety arrangements before booking.</dd></div>
            <div className="py-4"><dt className="font-semibold text-slate-900">Are rafting trips listed here?</dt><dd className="mt-2 text-sm leading-6 text-slate-600">No. The catalogue currently has no verified rafting operator or trip details. See the <Link href="/river-rafting" className="font-semibold text-[#9f3028] underline">rafting service status</Link>.</dd></div>
          </dl>
        </div>
      </section>
    </>
  );
}
