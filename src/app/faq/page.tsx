import { createPageMetadata } from "@/lib/seo";
import { faqs } from "@/lib/data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";

export const metadata = createPageMetadata({
  title: "Travel FAQ – Varanasi Tour Packages & Cabs",
  description: "Read the most common questions about Varanasi tour packages, cab rental, guides, payments and cancellations.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">FAQ</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Frequently asked questions</h1>
        </div>
        <FAQ items={faqs} />
      </section>
    </>
  );
}
