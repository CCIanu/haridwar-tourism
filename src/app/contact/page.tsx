import { createPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { siteConfig } from "@/lib/config";

export const metadata = createPageMetadata({
  title: "Contact Varanasi Tourism Team",
  description: "Get in touch for Varanasi package enquiries, cab booking, boat rides, local guides and pilgrimage travel planning.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Contact</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">Talk to our local Varanasi travel team</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <div className="space-y-4 text-sm text-slate-700">
              <div><span className="font-semibold text-slate-900">Phone:</span> <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-[#b91c1c]">{siteConfig.phone}</a></div>
              <div><span className="font-semibold text-slate-900">WhatsApp:</span> <a href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="text-[#b91c1c]">{siteConfig.whatsappNumber}</a></div>
              <div><span className="font-semibold text-slate-900">Email:</span> <a href={`mailto:${siteConfig.email}`} className="text-[#b91c1c]">{siteConfig.email}</a></div>
              <div><span className="font-semibold text-slate-900">Address:</span> {siteConfig.address}</div>
              <div><span className="font-semibold text-slate-900">Business hours:</span> Monday–Sunday, 24/7 response support</div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 text-sm font-semibold text-slate-900">Google Maps placeholder</div>
              <div className="h-52 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 p-4 text-sm text-slate-700">Map area for Varanasi centre</div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
            <EnquiryForm source="Contact form">
              <label className="flex flex-col gap-2 text-sm text-slate-600"><span>Travel date</span><input type="date" name="Travel date" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3" /></label>
              <label className="col-span-full flex flex-col gap-2 text-sm text-slate-600"><span>Message</span><textarea name="Message" rows={5} maxLength={2000} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3" placeholder="Tell us about your travel plan" /></label>
            </EnquiryForm>
          </div>
        </div>
      </section>
    </>
  );
}
