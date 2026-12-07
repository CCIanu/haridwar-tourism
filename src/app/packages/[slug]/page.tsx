import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RegionalPackageCard } from "@/components/RegionalPackageCard";
import { createPageMetadata } from "@/lib/seo";
import { getRegionalPackage, regionalTourPackages } from "@/lib/regional-data";

export function generateStaticParams() {
  return regionalTourPackages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getRegionalPackage(slug);
  if (!item) return createPageMetadata({ title: "Package not found", description: "This tour package is not available.", path: "/packages" });
  return createPageMetadata({ title: item.title, description: item.summary, path: `/packages/${item.slug}` });
}

export default async function RegionalPackagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getRegionalPackage(slug);
  if (!item) notFound();
  const related = regionalTourPackages.filter((tour) => tour.id !== item.id && tour.state === item.state).slice(0, 3);

  return (
    <>
      <Breadcrumbs items={[{ label: "Packages", href: "/packages" }, { label: item.title }]} />
      <article className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-[#b91c1c]">{item.state} · {item.category} · Sample itinerary</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">{item.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{item.summary}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600"><span>{item.days} days / {item.nights} nights</span><span>{item.destinations.join(" · ")}</span><span>Best time: {item.bestTime}</span></div>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#booking-enquiry" className="rounded-lg bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">Request this tour</a><Link href="/contact?subject=custom-tour" className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800">Customize itinerary</Link></div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-2xl bg-slate-100 sm:min-h-96"><Image src={item.image} alt={item.title} fill priority className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" /></div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="space-y-12">
            <section><h2 className="text-2xl font-bold text-slate-900">Day-by-day sample itinerary</h2><ol className="mt-5 border-l border-amber-300 pl-6">{item.itinerary.map((day) => <li key={day.day} className="relative pb-7 last:pb-0"><span className="absolute -left-[1.95rem] top-1 h-3 w-3 rounded-full border-2 border-[#b91c1c] bg-white" /><p className="text-xs font-semibold uppercase text-[#b91c1c]">Day {day.day}</p><h3 className="mt-1 text-lg font-semibold text-slate-900">{day.title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{day.description}</p></li>)}</ol></section>
            <section className="grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2"><div><h2 className="text-xl font-bold text-slate-900">Attractions</h2><ul className="mt-3 space-y-2 text-sm text-slate-600">{item.attractions.map((value) => <li key={value}>• {value}</li>)}</ul></div><div><h2 className="text-xl font-bold text-slate-900">Travel notes</h2><ul className="mt-3 space-y-2 text-sm text-slate-600">{item.travelNotes.map((value) => <li key={value}>• {value}</li>)}</ul></div></section>
            <section className="grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2"><div><h2 className="text-xl font-bold text-slate-900">Included</h2><ul className="mt-3 space-y-2 text-sm text-slate-600">{item.inclusions.map((value) => <li key={value}>• {value}</li>)}</ul></div><div><h2 className="text-xl font-bold text-slate-900">Not included</h2><ul className="mt-3 space-y-2 text-sm text-slate-600">{item.exclusions.map((value) => <li key={value}>• {value}</li>)}</ul></div></section>
            <section className="grid gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2"><div><h2 className="text-xl font-bold text-slate-900">Stay and transport</h2><p className="mt-3 text-sm leading-6 text-slate-600">{item.accommodation}</p><p className="mt-3 text-sm leading-6 text-slate-600">Transport: {item.transportOptions.join(" · ")}</p><p className="mt-2 text-sm leading-6 text-slate-600">Meals: {item.meals.join(" · ")}</p></div><div><h2 className="text-xl font-bold text-slate-900">Important terms</h2><p className="mt-3 text-sm leading-6 text-slate-600">{item.cancellationPolicy}</p><p className="mt-3 text-sm leading-6 text-slate-600">Add-on requests: {item.addOns.join(" · ")}</p></div></section>
            <section className="border-t border-slate-200 pt-8"><h2 className="text-xl font-bold text-slate-900">Frequently asked questions</h2><div className="mt-5 grid gap-5 sm:grid-cols-2">{item.faqs.map((faq) => <div key={faq.question}><h3 className="font-semibold text-slate-900">{faq.question}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p></div>)}</div></section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border-y-2 border-[#b91c1c] py-5"><p className="text-xs font-semibold uppercase text-slate-500">Indicative package</p><p className="mt-2 text-2xl font-bold text-slate-900">{item.startingPrice ? `From ₹${item.startingPrice.toLocaleString("en-IN")}` : "Price on request"}</p><p className="mt-2 text-sm leading-6 text-slate-600">No departure is confirmed by this page. Your request will remain pending until reviewed and explicitly confirmed.</p></div>
            <div id="booking-enquiry" className="mt-6"><h2 className="text-xl font-bold text-slate-900">Request availability</h2><p className="mt-2 text-sm text-slate-600">Submit your preferred dates and traveller details to create a pending enquiry.</p><Link href={`/booking/new?package=${item.slug}`} className="mt-4 inline-flex w-full justify-center rounded-lg bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">Book this tour</Link></div>
          </aside>
        </div>

        {related.length > 0 && <section className="mt-16 border-t border-slate-200 pt-9"><h2 className="text-2xl font-bold text-slate-900">Related packages</h2><div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{related.map((tour) => <RegionalPackageCard key={tour.id} packageItem={tour} />)}</div></section>}
      </article>
    </>
  );
}