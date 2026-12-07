import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function WhatsAppButton({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a
        href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-green-200 transition hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <a
        href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
        aria-label="Call us"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0f172a] text-white shadow-lg shadow-slate-200 transition hover:scale-105"
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}

export function FloatingContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-sm md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white">
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white">
          <Phone className="h-4 w-4" />
          Call
        </a>
        <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#b91c1c] px-4 py-3 text-sm font-semibold text-white">
          Plan Trip
        </Link>
      </div>
    </div>
  );
}
