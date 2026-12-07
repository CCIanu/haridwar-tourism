import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Star } from "lucide-react";
import { BookingWidget } from "@/components/BookingWidget";
import { getWhatsAppLink } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fffdf8]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(185,28,28,0.12),_transparent_38%)]" />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#fbbf24]/70 bg-[#fff7ed] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#b45309]">
              <MapPin className="h-3.5 w-3.5" />
              Haridwar • Rishikesh • Devprayag
            </div>

            <h1 className="max-w-xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Experience the Soul of Haridwar Kumbh
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
              Discover Haridwar with trusted local experts — spiritual tours, Ganga Aarti, boat rides, private cabs and unforgettable journeys.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/tours" className="inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#991b1b]">
                Explore Tour Packages
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#b91c1c] hover:text-[#b91c1c]">
                Plan My Trip
              </Link>
              <a href={getWhatsAppLink("Hello, I would like to plan my Haridwar trip.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#25D366] bg-[#ecfdf5] px-6 py-3 text-sm font-semibold text-[#166534] transition hover:bg-[#d1fae5]">
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["A", "S", "R"].map((letter) => (
                  <div key={letter} className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#f5f5f4] text-xs font-semibold text-slate-700">
                    {letter}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="flex items-center gap-1 text-[#d97706]">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                4.9 guest rating
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_25px_60px_rgba(15,23,42,0.12)]">
              <Image
                src="/images/hero/haridwar-hero.svg"
                alt="Haridwar ghat and spiritual tourism scene"
                width={900}
                height={1100}
                priority
                className="h-[360px] w-full object-cover sm:h-[440px] lg:h-[520px]"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <BookingWidget />
      </div>
    </section>
  );
}
