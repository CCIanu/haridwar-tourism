import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { blogPosts } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const item = blogPosts.find((post) => post.slug === slug);
    if (!item) {
      return createPageMetadata({ title: "Article not found", description: "The requested article could not be found.", path: "/travel-guide" });
    }
    return createPageMetadata({ title: item.title, description: item.excerpt, path: `/travel-guide/${item.slug}` });
  });
}

export default async function TravelGuideDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = blogPosts.find((post) => post.slug === slug);

  if (!item) {
    return <div className="mx-auto max-w-5xl px-4 py-20 text-center">Article not found.</div>;
  }

  return (
    <>
      <Breadcrumbs items={[{ label: "Travel Guide", href: "/travel-guide" }, { label: item.title }]} />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">{item.category}</p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">{item.title}</h1>
          <p className="mt-4 text-slate-600">{item.excerpt}</p>
          <div className="mt-5 flex items-center gap-4 text-sm text-slate-500">
            <span>{item.readTime}</span>
            <span>{item.date}</span>
          </div>
        </div>
      </section>
    </>
  );
}
