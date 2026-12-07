import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { blogPosts } from "@/lib/blog";
import { getWhatsAppLink } from "@/lib/config";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Haridwar Kumbh 2027: Planning Hub for Pilgrims",
  description: "Plan Haridwar Kumbh 2027 travel, reach Haridwar, understand ghats and bathing guidance, arrange accommodation and review official sources.",
  path: "/haridwar-kumbh-2027",
  image: "/images/hero/haridwar-hero.svg",
  keywords: ["Haridwar Kumbh 2027", "Haridwar Kumbh planning", "Kumbh 2027 dates", "Haridwar pilgrimage"],
});

export default function HaridwarKumbhPage() {
  const posts = blogPosts.filter((post) => post.categorySlug === "haridwar-kumbh-2027");
  return (
    <>
      <Breadcrumbs items={[{ label: "Haridwar Kumbh 2027" }]} />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">Kumbh 2027 planning hub</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">Haridwar Kumbh 2027: a practical travel and pilgrimage guide</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">Use this hub to organize routes, ghats, accommodation, transport, crowd safety and official updates. Event schedules and bathing dates must be confirmed from official authorities before any booking.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={getWhatsAppLink("Hello, I am planning for Haridwar Kumbh 2027. Please share accommodation and travel planning options.")} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold">Ask on WhatsApp</a>
            <Link href="/contact?subject=kumbh-2027" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">Request a plan</Link>
          </div>
        </section>

        <aside className="mt-7 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950">
          <strong>Verified-information notice:</strong> Do not rely on an unverified bathing calendar or social-media crowd claim. Check the <a href="https://haridwar.nic.in/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Haridwar District Administration</a> and <a href="https://uttarakhandtourism.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Uttarakhand Tourism</a> for the latest official announcements.
        </aside>

        <section className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b91c1c]">{post.readTime}</p>
              <h2 className="mt-2 text-xl font-bold leading-snug text-slate-900">{post.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
            </Link>
          ))}
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-6"><h2 className="text-lg font-bold">Planning priorities</h2><p className="mt-3 text-sm leading-7 text-slate-600">Arrival, accommodation, ghat route, identification, emergency contacts and a family meeting point.</p></div>
          <div className="rounded-2xl border border-slate-200 p-6"><h2 className="text-lg font-bold">Travel arrangements</h2><p className="mt-3 text-sm leading-7 text-slate-600">Compare train, bus, road and flight options, with the final transfer from Dehradun or Delhi planned separately.</p></div>
          <div className="rounded-2xl border border-slate-200 p-6"><h2 className="text-lg font-bold">Bathing safety</h2><p className="mt-3 text-sm leading-7 text-slate-600">Use marked ghats, obey authorities and avoid entering fast or unmarked river sections during changing conditions.</p></div>
        </section>
      </main>
    </>
  );
}
