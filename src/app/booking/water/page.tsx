import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WaterBookingForm } from "@/components/WaterBookingForm";
import { isBookingStorageConfigured } from "@/lib/booking-store";
import { isEnquiryEmailConfigured } from "@/lib/enquiry-email";
import { getWaterPackage } from "@/lib/destinations";
import { waterDestinationNames } from "@/lib/water-destinations";

export const metadata: Metadata = {
  title: "Water Experience Enquiry",
  description: "Send a water experience booking enquiry. Requests await operator and team confirmation.",
  robots: { index: false, follow: false },
};

export default async function WaterBookingPage({ searchParams }: { searchParams: Promise<{ destination?: string; service?: string; date?: string; adults?: string; children?: string }> }) {
  const { destination = "varanasi", service: slug, date, adults, children } = await searchParams;
  const experience = slug ? getWaterPackage(destination, slug) : undefined;
  if (!experience || experience.availabilityStatus === "unavailable") notFound();
  const initialDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= new Date().toISOString().slice(0, 10) ? date : undefined;
  const initialChildren = children && /^\d{1,2}$/.test(children) ? Math.min(Number(children), 29) : undefined;
  const initialAdults = adults && /^[1-9]\d?$/.test(adults) ? Math.min(Number(adults), 30 - (initialChildren ?? 0)) : undefined;

  return (
    <>
      <Breadcrumbs items={[{ label: waterDestinationNames[experience.destination], href: `/destinations/${experience.destination}` }, { label: experience.title, href: `/${experience.activityType === "boat-ride" ? "boat-rides" : experience.activityType === "river-rafting" ? "river-rafting" : "water-adventures"}/${experience.destination}/${experience.slug}` }, { label: "Enquiry" }]} />
      <section className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase text-[#9f3028]">Water experience enquiry · Not a confirmed booking</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Request {experience.title}</h1>
        <p className="mt-3 leading-7 text-slate-600">Share your group and date details. The team will review your request; no place is reserved until the operator confirms it.</p>
        {!isBookingStorageConfigured() && !isEnquiryEmailConfigured() ? (
          <p role="status" className="mt-8 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">Online enquiries are temporarily unavailable at the moment. Please use the contact page to reach the team.</p>
        ) : (
          <div className="mt-8 border-y border-slate-200 py-6 sm:py-8"><WaterBookingForm experience={experience} initialBooking={{ date: initialDate, adults: initialAdults, children: initialChildren }} /></div>
        )}
      </section>
    </>
  );
}