import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Refund Policy",
  description: "Sample refund policy information for travel enquiries and service bookings.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Refund Policy" }]} />
      <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Refund Policy</h1>
        <p className="mt-4 text-sm leading-7 text-slate-700">This refund statement is a placeholder and should be reviewed by legal and business stakeholders prior to publishing live. It should reflect the actual service-level refund terms and payment process.</p>
      </div>
    </section>
  );
}
