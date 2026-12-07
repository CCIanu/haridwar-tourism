import { createHash } from "node:crypto";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { isBookingStorageConfigured, supabaseRequest } from "@/lib/booking-store";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Request Status",
  description: "View the status of a booking request.",
  robots: { index: false, follow: false },
};

interface BookingStatusView {
  reference: string;
  booking_kind: "TOUR_PACKAGE" | "WATER_EXPERIENCE";
  service_slug: string | null;
  package_snapshot: { title: string; destinations: string[] };
  departure_date: string;
  return_date: string | null;
  adults: number;
  children: number;
  status: "PENDING" | "CONFIRMED" | "REJECTED" | "CANCELLED";
  email_verified_at: string | null;
  created_at: string;
}

export default async function BookingStatusPage({ params, searchParams }: { params: Promise<{ reference: string }>; searchParams: Promise<{ verified?: string }> }) {
  const [{ reference }, query] = await Promise.all([params, searchParams]);
  if (!isBookingStorageConfigured() || !/^HTG-[A-Za-z0-9_-]{20,40}$/.test(reference)) notFound();
  const hash = createHash("sha256").update(reference).digest("hex");
  const [booking] = await supabaseRequest<BookingStatusView[]>(`booking_requests?select=reference,booking_kind,service_slug,package_snapshot,departure_date,return_date,adults,children,status,email_verified_at,created_at&lookup_token_hash=eq.${hash}&limit=1`).catch(() => []);
  if (!booking) notFound();

  const confirmed = booking.status === "CONFIRMED";
  const message = confirmed
    ? "Your booking has been confirmed by the travel team. Please check your email for the confirmed details and instructions."
    : booking.status === "PENDING"
      ? "Your request is awaiting review. This is not a confirmed booking; travel services are not reserved yet."
      : `This booking request is ${booking.status.toLowerCase()}. Contact the travel team if you need help.`;

  return (
    <>
      <Breadcrumbs items={[{ label: "Booking status" }]} />
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6">
        <p className="text-sm font-semibold uppercase text-[#b91c1c]">Reference {booking.reference}</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">{confirmed ? "Booking confirmed" : booking.status === "PENDING" ? "Request received" : "Booking update"}</h1>
        <p className="mt-4 leading-7 text-slate-600">{message}</p>
        {query.verified === "1" && <p role="status" className="mt-4 border-l-4 border-emerald-600 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">Email verified. Your request is still pending review; it is not a confirmed booking.</p>}
        <div className="mt-8 grid gap-5 border-y border-slate-200 py-6 sm:grid-cols-2">
          <div><p className="text-xs font-semibold uppercase text-slate-500">{booking.booking_kind === "WATER_EXPERIENCE" ? "Water experience" : "Package"}</p><p className="mt-1 font-semibold text-slate-900">{booking.package_snapshot.title}</p></div>
          <div><p className="text-xs font-semibold uppercase text-slate-500">Status</p><p className="mt-1 font-semibold text-slate-900">{booking.status}</p></div>
          <div><p className="text-xs font-semibold uppercase text-slate-500">Travel dates</p><p className="mt-1 text-slate-800">{booking.departure_date}{booking.return_date ? ` to ${booking.return_date}` : ""}</p></div>
          <div><p className="text-xs font-semibold uppercase text-slate-500">Travellers</p><p className="mt-1 text-slate-800">{booking.adults + booking.children} ({booking.adults} adults, {booking.children} children)</p></div>
          {booking.status === "PENDING" && <div><p className="text-xs font-semibold uppercase text-slate-500">Email verification</p><p className="mt-1 text-slate-800">{booking.email_verified_at ? "Verified" : "Check your inbox for a verification link. Confirmation requires a verified email."}</p></div>}
        </div>
        <div className="mt-8 flex flex-wrap gap-3"><Link href={booking.booking_kind === "WATER_EXPERIENCE" ? "/boat-rides" : "/packages"} className="rounded-lg bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">{booking.booking_kind === "WATER_EXPERIENCE" ? "Browse boat rides" : "Browse packages"}</Link><Link href="/contact" className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800">Contact the team</Link></div>
      </section>
    </>
  );
}