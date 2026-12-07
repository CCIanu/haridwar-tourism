import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Website privacy policy for travel enquiries, contact information and website usage.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
        <p className="mt-4 text-sm leading-7 text-slate-700">This legal text is a placeholder and should be reviewed by a qualified legal advisor before public release. The site may collect contact details through enquiry forms or WhatsApp and use them only to respond to travel-related requests.</p>
      </div>
    </section>
  );
}
