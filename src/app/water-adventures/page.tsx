import type { Metadata } from "next";
import { WaterPackageExplorer } from "@/components/WaterPackageExplorer";
import { createPageMetadata } from "@/lib/seo";
import { waterAdventurePackages } from "@/lib/water-adventures";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Water Adventures and River Experiences | Enquiries",
    description: "Browse water adventure, kayaking, heritage, and regional trip enquiries. Activities require verified operators, permits, safety details, and date confirmation.",
    path: "/water-adventures",
    keywords: ["water adventures India enquiry", "Rishikesh kayaking enquiry", "river experiences booking"],
  }),
  robots: { index: waterAdventurePackages.some((item) => item.verified), follow: true },
};

export default function WaterAdventuresPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[linear-gradient(115deg,#eef5f1_0%,#fffdf8_60%,#f4e9e2_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#9f3028]">Water experiences · Regional enquiries</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900">Water adventures and river experiences</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700">Browse kayaking, heritage, water-sports, and combo enquiries by destination. These editable placeholders do not confirm a provider, permit, safety plan, or live availability.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"><WaterPackageExplorer packages={waterAdventurePackages} /></section>
    </>
  );
}
