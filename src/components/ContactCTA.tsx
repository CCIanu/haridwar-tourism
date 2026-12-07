import Link from "next/link";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function ContactCTA({ heading = "Ready to plan your Varanasi trip?", subheading = "Our local team can help with packages, cab bookings, guides and group travel." }: { heading?: string; subheading?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-[#0f172a] px-6 py-10 text-white shadow-xl sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#fbbf24]">Let’s plan it</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h2>
            <p className="mt-3 max-w-2xl text-slate-300">{subheading}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white/5 px-5 py-3 text-sm font-semibold text-white">
              <Phone className="h-4 w-4" />
              Call Us
            </a>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
