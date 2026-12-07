import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogListing } from "@/components/BlogListing";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { blogPosts, getCategoryBySlug } from "@/lib/blog";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return [
    { slug: "haridwar-kumbh-2027" },
    { slug: "rishikesh-tourism" },
    { slug: "char-dham-yatra" },
    { slug: "devprayag-spiritual-tourism" },
    { slug: "uttarakhand-tourism-road-trips" },
    { slug: "packages-travel-information" },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return createPageMetadata({ title: "Blog category not found", description: "The category could not be found.", path: "/blog" });
  return createPageMetadata({
    title: `${category.name} Travel Guides`,
    description: category.description,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  const posts = blogPosts.filter((post) => post.categorySlug === slug);
  return (
    <>
      <Breadcrumbs items={[{ label: "Travel Blog", href: "/blog" }, { label: category.name }]} />
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">Travel guide category</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-900">{category.name}</h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-600">{category.description}</p>
        <div className="mt-8"><BlogListing posts={posts} /></div>
      </section>
    </>
  );
}
