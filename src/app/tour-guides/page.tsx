import { createPageMetadata } from "@/lib/seo";
import { guides } from "@/lib/data";
import { GuideCard } from "@/components/GuideCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Varanasi Tour Guides",
  description: "Hire an English, Hindi, French or Japanese-speaking local guide in Varanasi for temple, ghat and heritage tours.",
  path: "/tour-guides",
});

export default function TourGuidesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Tour Guides" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Tour Guides</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Meet local guides who know Varanasi intimately</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {guides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </section>
    </>
  );
}
