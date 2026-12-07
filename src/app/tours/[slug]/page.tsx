import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock3, MapPin, Star } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { tourPackages } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PackageCard } from "@/components/PackageCard";

export function generateStaticParams() {
  return tourPackages.map((tour) => ({ slug: tour.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const item = tourPackages.find((tour) => tour.slug === slug);
    if (!item) {
      return createPageMetadata({ title: "Tour package not found", description: "The requested package is not available.", path: "/tours" });
    }
    return createPageMetadata({
      title: item.title,
      description: item.shortDescription,
      path: `/tours/${item.slug}`,
    });
  });
}

export default async function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = tourPackages.find((tour) => tour.slug === slug);

  if (!item) {
    return <div className="mx-auto max-w-5xl px-4 py-20 text-center">Package not found.</div>;
  }

  const relatedTours = tourPackages.filter((tour) => tour.id !== item.id).slice(0, 3);

  return (
    <>
      <Breadcrumbs items={[{ label: "Tours", href: "/tours" }, { label: item.title }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-4 inline-flex rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#b45309]">{item.badge}</div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">{item.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#b91c1c]" />{item.duration}</span>
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#b91c1c]" />{item.destination.join(" • ")}</span>
              <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 text-[#d97706] fill-current" />{item.rating}</span>
            </div>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{item.shortDescription}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`https://wa.me/919335922925?text=${encodeURIComponent(`Hello, I am interested in the ${item.title}. Please share availability, itinerary and price.`)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white">WhatsApp</a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">Enquire Now <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">Starting from</div>
            <div className="mt-2 text-4xl font-bold text-slate-900">₹{item.priceFrom.toLocaleString("en-IN")}</div>
            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div>Pickup: {item.pickup}</div>
              <div>Accommodation: {item.accommodation}</div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Highlights</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-[#16a34a]" />{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Day-wise itinerary</h2>
              <div className="mt-6 space-y-5">
                {item.itinerary.map((day) => (
                  <div key={day.day} className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">{day.day}</div>
                    <div className="mt-2 text-lg font-semibold text-slate-900">{day.title}</div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{day.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Inclusions & exclusions</h2>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Inclusions</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">{item.inclusions.map((i) => <li key={i}>• {i}</li>)}</ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Exclusions</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">{item.exclusions.map((i) => <li key={i}>• {i}</li>)}</ul>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Important information</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">{item.importantInfo.map((i) => <li key={i}>• {i}</li>)}</ul>
            </div>

            <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">FAQ</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                {item.faq.map((faqItem) => (
                  <div key={faqItem.question} className="rounded-xl bg-slate-50 p-4">
                    <div className="font-semibold text-slate-900">{faqItem.question}</div>
                    <p className="mt-2">{faqItem.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Optional activities</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">{item.optionalActivities.map((a) => <li key={a}>• {a}</li>)}</ul>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Pricing</h3>
              <p className="mt-3 text-sm text-slate-600">Pricing is indicative and subject to room availability, group size and route requirements.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">Cancellation policy</h3>
              <p className="mt-3 text-sm text-slate-600">Final cancellation terms are confirmed before booking, and any supplier-specific conditions should be reviewed before payment.</p>
            </div>
          </aside>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-slate-900">Similar tours</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedTours.map((tour) => (
              <PackageCard key={tour.id} packageItem={tour} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
