import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { destinationCatalog, getPackagesForDestination } from "@/lib/regional-data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RegionalPackageCard } from "@/components/RegionalPackageCard";

export function generateStaticParams() {
  return destinationCatalog.map((destination) => ({ slug: destination.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = destinationCatalog.find((destination) => destination.slug === slug);
  if (!item) return createPageMetadata({ title: "Destination not found", description: "Requested destination was not found.", path: "/destinations" });
  return createPageMetadata({ title: `${item.name}, ${item.state}`, description: item.description, path: `/destinations/${item.slug}` });
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = destinationCatalog.find((destination) => destination.slug === slug);
  if (!item) return <div className="mx-auto max-w-5xl px-4 py-20 text-center">Destination not found.</div>;

  const packages = getPackagesForDestination(item);
  const related = destinationCatalog.filter((destination) => destination.state === item.state && destination.id !== item.id).slice(0, 3);
  const faqs = [
    { question: `How long should I plan for ${item.name}?`, answer: `A suggested visit is ${item.suggestedDuration}. Actual time depends on your interests, travel connections and local schedules.` },
    { question: `When is the best time to visit ${item.name}?`, answer: `${item.bestTime}. Check current local conditions before travel, especially for weather-dependent destinations.` },
    { question: "Can I request a custom itinerary?", answer: "Yes. Send an enquiry with your dates and preferences. Availability and services are confirmed before any booking is accepted." },
  ];

  return (
    <>
      <Breadcrumbs items={[{ label: "Destinations", href: "/destinations" }, { label: item.name }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-[#b91c1c]">{item.state} · {item.subtitle}</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">{item.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{item.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#packages" className="rounded-lg bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">Explore tour ideas</a>
              <Link href="/contact?subject=custom-tour" className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800">Request a custom tour</Link>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-2xl bg-slate-100 sm:min-h-96">
            <Image src={item.image} alt={`${item.name}, ${item.state}`} fill priority className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <section className="border-t-2 border-[#b91c1c] pt-4"><h2 className="font-bold text-slate-900">Best time</h2><p className="mt-2 text-sm leading-6 text-slate-600">{item.bestTime}</p></section>
          <section className="border-t-2 border-[#b91c1c] pt-4"><h2 className="font-bold text-slate-900">Suggested duration</h2><p className="mt-2 text-sm leading-6 text-slate-600">{item.suggestedDuration}</p></section>
          <section className="border-t-2 border-[#b91c1c] pt-4"><h2 className="font-bold text-slate-900">Getting there</h2><ul className="mt-2 space-y-1 text-sm leading-6 text-slate-600">{item.howToReach.map((value) => <li key={value}>{value}</li>)}</ul></section>
        </div>

        <section className="mt-12 grid gap-10 border-t border-slate-200 py-10 md:grid-cols-2">
          <div><h2 className="text-2xl font-bold text-slate-900"></h2><ul className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">{item.attractions.map((attraction) => <li key={attraction} className="border-l-2 border-[#d97706] py-1 pl-3">{attraction}</li>)}</ul></div>
          <div><h2 className="text-2xl font-bold text-slate-900">Things to do</h2><ul className="mt-4 space-y-2 text-sm text-slate-700">{item.thingsToDo.map((activity) => <li key={activity}>• {activity}</li>)}</ul></div>
        </section>

        <section id="packages" className="border-t border-slate-200 py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-sm font-semibold uppercase text-[#b91c1c]">Plan your visit</p><h2 className="mt-2 text-3xl font-bold text-slate-900">Tour package ideas</h2></div>
            <Link href="/tours" className="text-sm font-semibold text-[#b91c1c]">Browse all packages</Link>
          </div>
          {packages.length ? <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{packages.map((tour) => <RegionalPackageCard key={tour.id} packageItem={tour} />)}</div> : <p className="mt-5 text-slate-600">No published package is configured for this destination yet. Custom enquiries are welcome.</p>}
        </section>

        {related.length > 0 && <section className="border-t border-slate-200 py-10"><h2 className="text-2xl font-bold text-slate-900">More in {item.state}</h2><div className="mt-4 flex flex-wrap gap-3">{related.map((destination) => <Link key={destination.id} href={`/destinations/${destination.slug}`} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-[#b91c1c]">{destination.name}</Link>)}</div></section>}

        <section className="border-t border-slate-200 py-10"><h2 className="text-2xl font-bold text-slate-900">Travel questions</h2><div className="mt-5 grid gap-5 md:grid-cols-3">{faqs.map((faq) => <div key={faq.question}><h3 className="font-semibold text-slate-900">{faq.question}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p></div>)}</div></section>
      </section>
    </>
  );
}
