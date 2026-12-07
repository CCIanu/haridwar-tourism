import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for travel enquiries, bookings and service requests on this travel website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
      <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Terms & Conditions</h1>
        <p className="mt-4 text-sm leading-7 text-slate-700">This content is a placeholder for business review. Final legal wording should be checked and approved by the business owner before publication.</p>
      </div>
    </section>
  );
}
