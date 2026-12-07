import type { Metadata } from "next";
import { WaterPackageExplorer } from "@/components/WaterPackageExplorer";
import { createPageMetadata } from "@/lib/seo";
import { riverRaftingPackages } from "@/lib/river-rafting";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "River Rafting Enquiries by Destination",
    description: "Browse rafting enquiry placeholders by destination. Confirm authorized operators, exact stretches, age and weight limits, season, and safety requirements before travel.",
    path: "/river-rafting",
    keywords: ["Rishikesh river rafting booking enquiry", "rafting season Rishikesh", "Rishikesh rafting requirements"],
  }),
  robots: { index: riverRaftingPackages.some((item) => item.verified), follow: true },
};

export default function RiverRaftingPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[linear-gradient(115deg,#eef5f1_0%,#fffdf8_60%,#f4e9e2_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#9f3028]">Rafting packages · Enquiry listings</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900">River rafting enquiries by destination</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">Rafting is not assumed to be available at every destination. No package is confirmed until an authorized operator verifies its route, permissions, season, participant eligibility, water conditions, and safety plan.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><WaterPackageExplorer packages={riverRaftingPackages} /></section>
    </>
  );
}
