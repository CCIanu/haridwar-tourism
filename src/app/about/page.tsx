import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "About Us",
  description: "Learn more about our local Varanasi travel team, our service philosophy and how we help travellers plan thoughtful journeys.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About" }]} />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">About</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">A local travel team rooted in Varanasi</h1>
        </div>
        <div className="space-y-6 text-slate-700">
          <p>We help travellers discover Varanasi, Kashi and nearby spiritual destinations with clear planning, local insight and supportive service before and during the trip.</p>
          <p>Our work is focused on practical, warm and reliable travel assistance: temple routes, family sightseeing, cabs, Ganga Aarti planning, group transfers, local guides and customised pilgrimage trips.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Our mission</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">To make spiritual travel in Varanasi more comfortable, more informed and more personal for every visitor.</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Why travel with us</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">We combine route planning, local knowledge, transparent communication and a practical understanding of guest comfort.</p>
            </div>
          </div>
          <div className="rounded-[1.5rem] bg-[#fff7ed] p-6">
            <h2 className="text-xl font-semibold text-slate-900">Responsible tourism</h2>
            <p className="mt-3 text-sm leading-7 text-slate-700">We support respectful and mindful travel in temple areas, heritage sites and riverfront spaces by encouraging practical guidance, local understanding and visitor awareness.</p>
          </div>
        </div>
      </section>
    </>
  );
}
