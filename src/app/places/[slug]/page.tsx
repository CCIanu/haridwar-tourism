import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { localPlaces } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return localPlaces.map((place) => ({ slug: place.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const item = localPlaces.find((place) => place.slug === slug);
    if (!item) {
      return createPageMetadata({ title: "Place not found", description: "Requested place not found.", path: "/places" });
    }
    return createPageMetadata({ title: item.title, description: item.summary, path: `/places/${item.slug}` });
  });
}

export default async function LocalPlacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = localPlaces.find((place) => place.slug === slug);

  if (!item) {
    return <div className="mx-auto max-w-5xl px-4 py-20 text-center">Place not found.</div>;
  }

  return (
    <>
      <Breadcrumbs items={[{ label: "Places", href: "/places" }, { label: item.title }]} />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900">{item.title}</h1>
        <p className="mt-4 text-lg text-slate-600">{item.summary}</p>
        <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-3">
            {item.quickFacts.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-slate-50 p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b91c1c]">{fact.label}</div>
                <div className="mt-2 text-sm text-slate-700">{fact.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            {item.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-bold text-slate-900">{section.heading}</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {section.content.map((line) => <li key={line}>• {line}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
