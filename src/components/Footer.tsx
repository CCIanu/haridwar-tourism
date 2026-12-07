import Link from "next/link";
import { Globe, Mail, MapPin, MessageCircle, Phone, Play, Camera } from "lucide-react";
import { siteConfig } from "@/lib/config";

const footerLinks = {
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Travel Blog", href: "/blog" },
    { label: "Travel Guide", href: "/travel-guide" },
  ],
  tours: [
    { label: "Tour Packages", href: "/tours" },
    { label: "Regional Packages", href: "/packages" },
    { label: "Pilgrimage Tours", href: "/tours?category=pilgrimage" },
    { label: "Heritage Tours", href: "/tours?category=heritage" },
    { label: "Hill Station Tours", href: "/tours?category=hill" },
    { label: "Wildlife and Nature Tours", href: "/tours?category=nature" },
    { label: "Custom Tour Request", href: "/contact?subject=custom-tour" },
    { label: "Kashi Darshan", href: "/tours?category=spiritual" },
    { label: "Boat Rides", href: "/boat-rides" },
    { label: "Tour Guides", href: "/tour-guides" },
  ],
  cabs: [
    { label: "Cab Rental", href: "/cab-rental" },
    { label: "Tempo Traveller", href: "/tempo-traveller" },
    { label: "Airport Transfer", href: "/cab-rental" },
    { label: "Outstation Taxi", href: "/cab-rental" },
  ],
  destinations: [
    { label: "Varanasi", href: "/destinations/varanasi" },
    { label: "Sarnath", href: "/destinations/sarnath" },
    { label: "Ayodhya", href: "/destinations/ayodhya" },
    { label: "Prayagraj", href: "/destinations/prayagraj" },
  ],
  support: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cancellation Policy", href: "/cancellation-policy" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#b91c1c] text-sm font-bold text-white">V</div>
              <div>
                <div className="text-lg font-semibold tracking-[0.2em] text-white">VARANASI</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#fbbf24]">Spiritual & Tourism</div>
              </div>
            </div>
            <p className="max-w-xs text-sm text-slate-300">
              Trusted local support for spiritual journeys, temple visits, cab bookings, boat rides and family travel in Varanasi.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {siteConfig.socialLinks.instagram && (
                <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-200 transition hover:border-[#b91c1c] hover:text-white">
                  <Camera className="h-4 w-4" />
                </a>
              )}
              {siteConfig.socialLinks.facebook && (
                <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-200 transition hover:border-[#b91c1c] hover:text-white">
                  <Globe className="h-4 w-4" />
                </a>
              )}
              {siteConfig.socialLinks.youtube && (
                <a href={siteConfig.socialLinks.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-200 transition hover:border-[#b91c1c] hover:text-white">
                  <Play className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#fbbf24]">Company</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {footerLinks.company.map((link) => (
                <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#fbbf24]">Tours</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {footerLinks.tours.map((link) => (
                <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#fbbf24]">Cab Services</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              {footerLinks.cabs.map((link) => (
                <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#fbbf24]">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-[#fbbf24]" /><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-white">{siteConfig.phone}</a></li>
              <li className="flex items-start gap-2"><MessageCircle className="mt-0.5 h-4 w-4 text-[#fbbf24]" /><a href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="hover:text-white">{siteConfig.whatsappNumber}</a></li>
              <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#fbbf24]" /><a href={`mailto:${siteConfig.email}`} className="min-w-0 break-all hover:text-white">{siteConfig.email}</a></li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fbbf24]" /><span className="min-w-0">{siteConfig.address}</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-slate-800 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2025 Varanasi Spiritual & Tourism Services. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            {footerLinks.support.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-white">{link.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
