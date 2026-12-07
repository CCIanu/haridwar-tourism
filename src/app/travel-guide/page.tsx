import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { blogPosts } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Varanasi Travel Guide & Blog",
  description: "Read practical guides for the best ghats, temples, travel timings, routes and spiritual experiences in Varanasi.",
  path: "/travel-guide",
});

export default function TravelGuidePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Travel Guide" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Travel Guide</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Guides and itineraries for Varanasi and nearby destinations</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/travel-guide/${post.slug}`} className="block rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">{post.category}</div>
              <h2 className="text-xl font-semibold text-slate-900">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                <span>{post.readTime}</span>
                <span>{post.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
