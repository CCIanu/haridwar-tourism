import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingRequestForm } from "@/components/BookingRequestForm";
import { getRegionalPackage } from "@/lib/regional-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a Tour Booking",
  description: "Send a secure tour booking enquiry. Your request remains pending until confirmed by an administrator.",
  robots: { index: false, follow: false },
};

export default async function NewBookingPage({ searchParams }: { searchParams: Promise<{ package?: string }> }) {
  const { package: slug } = await searchParams;
  const packageItem = slug ? getRegionalPackage(slug) : undefined;
  if (!packageItem || packageItem.availability !== "ENQUIRY_ONLY" && packageItem.availability !== "AVAILABLE") notFound();

  return (
    <>
      <Breadcrumbs items={[{ label: "Packages", href: "/packages" }, { label: "Booking enquiry" }]} />
      <section className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase text-[#b91c1c]">Booking enquiry · Not a confirmed booking</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Request {packageItem.title}</h1>
        <p className="mt-3 text-slate-600">Dates and services are subject to review. No payment is collected here. The team will contact you after reviewing the request.</p>
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-8"><BookingRequestForm packageItem={packageItem} /></div>
      </section>
    </>
  );
}