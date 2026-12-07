import { BookingLookupForm } from "@/components/BookingLookupForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Booking",
  description: "Look up a booking request using its private booking reference.",
  robots: { index: false, follow: false },
};

export default function BookingLookupPage() {
  return <section className="mx-auto max-w-2xl px-4 pb-20 pt-12 sm:px-6"><p className="text-sm font-semibold uppercase text-[#b91c1c]">My booking</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Look up a request</h1><p className="mt-4 leading-7 text-slate-600">Enter the private reference from your request confirmation. Treat it like a password: anyone with the reference can view the booking status, so do not share it publicly.</p><BookingLookupForm /></section>;
}