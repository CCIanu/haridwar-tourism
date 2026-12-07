import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { guides } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const item = guides.find((guide) => guide.slug === slug);
    if (!item) {
      return createPageMetadata({ title: "Guide not found", description: "The requested guide was not found.", path: "/tour-guides" });
    }
    return createPageMetadata({ title: item.name, description: `${item.name} is a local guide with ${item.experience} of experience and expertise in ${item.specialization.join(", ")}.`, path: `/tour-guides/${item.slug}` });
  });
}

export default async function GuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = guides.find((guide) => guide.slug === slug);

  if (!item) {
    return <div className="mx-auto max-w-5xl px-4 py-20 text-center">Guide not found.</div>;
  }

  return (
    <>
      <Breadcrumbs items={[{ label: "Tour Guides", href: "/tour-guides" }, { label: item.name }]} />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-4xl font-bold text-slate-900">{item.name}</h1>
          <div className="mt-4 text-slate-600">Languages: {item.languages.join(" • ")}</div>
          <div className="mt-2 text-slate-600">Experience: {item.experience}</div>
          <div className="mt-2 text-slate-600">Specialization: {item.specialization.join(", ")}</div>
          <div className="mt-2 text-slate-600">Hourly rate: ₹{item.hourlyRate}</div>
        </div>
      </section>
    </>
  );
}
