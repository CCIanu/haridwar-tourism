import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { blogPosts, getBlogPost, getCategoryBySlug } from "@/lib/blog";
import { getWhatsAppLink } from "@/lib/config";
import { siteConfig } from "@/lib/config";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return createPageMetadata({ title: "Article not found", description: "The requested travel guide could not be found.", path: "/blog" });
  return createPageMetadata({
    title: `${post.title} | Uttarakhand Travel Guide`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords],
  });
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const category = getCategoryBySlug(post.categorySlug);
  const related = post.relatedSlugs.map(getBlogPost).filter((item): item is typeof blogPosts[number] => Boolean(item));
  const canonical = siteConfig.siteUrl ? new URL(`/blog/${post.slug}`, siteConfig.siteUrl).toString() : `/blog/${post.slug}`;
  const whatsappMessage = `Hello, I read your ${post.title} guide. Please share available tour packages and travel details.`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: siteConfig.siteUrl ? new URL(post.image, siteConfig.siteUrl).toString() : post.image,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Organization", name: siteConfig.businessName },
    publisher: { "@type": "Organization", name: siteConfig.businessName },
    mainEntityOfPage: canonical,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl ? siteConfig.siteUrl : "/" },
      { "@type": "ListItem", position: 2, name: "Travel Blog", item: siteConfig.siteUrl ? new URL("/blog", siteConfig.siteUrl).toString() : "/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <Breadcrumbs items={[{ label: "Travel Blog", href: "/blog" }, { label: category?.name ?? "Guide", href: `/blog/category/${post.categorySlug}` }, { label: post.title }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <header className="grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-center">
          <div>
            <Link href={`/blog/category/${post.categorySlug}`} className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b91c1c]">{post.category}</Link>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
              <span>By {post.author}</span><span>{post.readTime}</span><span>Updated {post.updatedAt}</span>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 sm:min-h-96">
            <Image src={post.image} alt={post.imageAlt} fill priority sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
          </div>
        </header>

        {post.categorySlug === "haridwar-kumbh-2027" && (
          <aside className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950">
            <strong>Time-sensitive travel information:</strong> The Kumbh 2027 schedule, bathing dates and crowd-control arrangements must be confirmed from the official Haridwar District Administration or Uttarakhand government announcements. This guide does not publish an unverified bathing calendar or accommodation price.
          </aside>
        )}

        <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,720px)_220px]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">On this page</p>
            <nav className="mt-3 space-y-2" aria-label="Table of contents">
              {post.sections.map((section) => (
                <a key={section.heading} href={`#${slugify(section.heading)}`} className="block border-l border-slate-200 pl-3 text-sm leading-6 text-slate-600 hover:border-[#b91c1c] hover:text-[#b91c1c]">{section.heading}</a>
              ))}
              <a href="#faqs" className="block border-l border-slate-200 pl-3 text-sm leading-6 text-slate-600 hover:border-[#b91c1c] hover:text-[#b91c1c]">Frequently asked questions</a>
            </nav>
          </aside>

          <div className="min-w-0">
            <div className="rounded-2xl bg-slate-950 p-6 text-white">
              <p className="text-sm leading-7 text-slate-200">Planning a {post.categorySlug === "haridwar-kumbh-2027" ? "Haridwar Kumbh" : "Uttarakhand"} journey?</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={getWhatsAppLink(whatsappMessage)} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white">Enquire on WhatsApp</a>
                <Link href="/contact" className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white">Contact us</Link>
              </div>
            </div>

            <div className="mt-8 space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 id={slugify(section.heading)} className="scroll-mt-28 text-2xl font-bold text-slate-900">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-[16px] leading-8 text-slate-700">{paragraph}</p>)}
                  {section.bullets && <ul className="mt-4 grid gap-2 text-sm leading-7 text-slate-700 sm:grid-cols-2">{section.bullets.map((bullet) => <li key={bullet} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">✓ {bullet}</li>)}</ul>}
                </section>
              ))}
            </div>

            <section id="faqs" className="mt-12 scroll-mt-28 border-t border-slate-200 pt-9">
              <h2 className="text-2xl font-bold text-slate-900">Frequently asked questions</h2>
              <div className="mt-5 space-y-4">
                {post.faqs.map((faq) => (
                  <details key={faq.question} className="rounded-xl border border-slate-200 bg-white p-5">
                    <summary className="cursor-pointer font-semibold text-slate-900">{faq.question}</summary>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-xl font-bold text-slate-900">Useful sources</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {post.externalReferences.map((reference) => <li key={reference.href}><a href={reference.href} target="_blank" rel="noopener noreferrer" className="text-[#b91c1c] underline decoration-red-200 underline-offset-4">{reference.label}</a></li>)}
              </ul>
              <p className="mt-5 text-xs leading-6 text-slate-500">Last editorial review: {post.updatedAt}. Check live official notices before travel for dates, permits, weather, road closures and temple operations.</p>
            </section>

            <div className="mt-10 rounded-2xl bg-[#b91c1c] p-6 text-white">
              <h2 className="text-2xl font-bold">Need help planning this journey?</h2>
              <p className="mt-3 text-sm leading-7 text-red-50">Let our travel team prepare a written route, accommodation and transport plan for your dates.</p>
              <div className="mt-5 flex flex-wrap gap-3"><a href={getWhatsAppLink(whatsappMessage)} target="_blank" rel="noreferrer" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#b91c1c]">WhatsApp enquiry</a><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="rounded-full border border-white/50 px-5 py-3 text-sm font-semibold">Call now</a><Link href="/packages" className="rounded-full border border-white/50 px-5 py-3 text-sm font-semibold">Explore packages</Link></div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Useful links</p>
            <div className="mt-3 space-y-2">
              {post.pillarSlug && post.pillarSlug !== post.slug && <Link href={`/blog/${post.pillarSlug}`} className="block rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 hover:border-[#b91c1c]">Read the pillar guide</Link>}
              {post.packageLinks.map((link) => <Link key={link.href} href={link.href} className="block rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 hover:border-[#b91c1c]">{link.label}</Link>)}
              {post.destinationLinks.map((link) => <Link key={link.href} href={link.href} className="block rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 hover:border-[#b91c1c]">{link.label}</Link>)}
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-slate-200 pt-9">
            <h2 className="text-2xl font-bold text-slate-900">Related travel guides</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-3">
              {related.map((item) => <Link key={item.id} href={`/blog/${item.slug}`} className="rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:shadow-md"><p className="text-xs font-semibold uppercase text-[#b91c1c]">{item.category}</p><h3 className="mt-2 font-semibold leading-7 text-slate-900">{item.title}</h3></Link>)}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
