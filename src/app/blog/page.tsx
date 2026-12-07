import type { Metadata } from "next";
import Link from "next/link";
import { BlogListing } from "@/components/BlogListing";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { blogCategories, blogPosts } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Uttarakhand Travel Guides, Itineraries & Pilgrimage Blog",
  description: "Explore practical Haridwar, Rishikesh, Char Dham, Devprayag and Uttarakhand travel guides, itineraries, route advice and family tour planning.",
  path: "/blog",
  image: "/images/hero/haridwar-hero.svg",
  keywords: ["Uttarakhand travel blog", "Haridwar travel guide", "Rishikesh tourism", "Char Dham Yatra", "Uttarakhand itineraries"],
});

export default function BlogPage() {
  const featured = blogPosts.find((post) => post.slug === "haridwar-kumbh-mela-2027-complete-guide");
  const rishikesh = blogPosts.find((post) => post.slug === "rishikesh-travel-guide");
  const charDham = blogPosts.find((post) => post.slug === "char-dham-yatra-2027-complete-guide");

  return (
    <>
      <Breadcrumbs items={[{ label: "Travel Blog" }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950 text-white">
          <div className="grid lg:grid-cols-[1fr_0.9fr]">
            <div className="p-8 sm:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">Uttarakhand travel journal</p>
              <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Plan a meaningful journey through Uttarakhand</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-200">Practical pilgrimage guides, mountain routes, family itineraries and verified planning checks for Haridwar, Rishikesh and the Char Dham region.</p>
              <Link href="/haridwar-kumbh-2027" className="mt-7 inline-flex rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white">Explore Haridwar Kumbh 2027</Link>
            </div>
            {featured && (
              <div className="border-t border-white/10 p-6 lg:border-l lg:border-t-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">Featured guide</p>
                <h2 className="mt-3 text-2xl font-bold">{featured.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">{featured.excerpt}</p>
                <Link href={`/blog/${featured.slug}`} className="mt-5 inline-flex text-sm font-semibold text-amber-300">Read the complete guide →</Link>
              </div>
            )}
          </div>
        </div>

        <nav className="mt-8 flex flex-wrap gap-2" aria-label="Blog categories">
          {blogCategories.map((category) => (
            <Link key={category.slug} href={`/blog/category/${category.slug}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-[#b91c1c] hover:text-[#b91c1c]">{category.name}</Link>
          ))}
        </nav>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {rishikesh && <Link href={`/blog/${rishikesh.slug}`} className="rounded-[1.5rem] border border-slate-200 bg-white p-6"><p className="text-xs font-semibold uppercase text-[#b91c1c]">Rishikesh</p><h2 className="mt-2 text-2xl font-bold text-slate-900">{rishikesh.title}</h2></Link>}
          {charDham && <Link href={`/blog/${charDham.slug}`} className="rounded-[1.5rem] border border-slate-200 bg-white p-6"><p className="text-xs font-semibold uppercase text-[#b91c1c]">Char Dham</p><h2 className="mt-2 text-2xl font-bold text-slate-900">{charDham.title}</h2></Link>}
        </div>

        <div className="mt-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">Latest travel articles</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Explore all Uttarakhand guides</h2>
          <div className="mt-7"><BlogListing posts={blogPosts} /></div>
        </div>
      </section>
    </>
  );
}
