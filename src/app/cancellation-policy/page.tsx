import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Cancellation Policy",
  description: "Sample cancellation policy for Varanasi tours, cabs and group travel services.",
  path: "/cancellation-policy",
});

export default function CancellationPolicyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Cancellation Policy" }]} />
      <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Cancellation Policy</h1>
        <p className="mt-4 text-sm leading-7 text-slate-700">Cancellation terms are illustrative and require validation by the business before publishing. The exact policy should reflect the operator’s final booking conditions and any third-party supplier terms.</p>
      </div>
    </section>
  );
}
