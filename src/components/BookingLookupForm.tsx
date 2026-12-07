"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function BookingLookupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  function lookup(formData: FormData) {
    const reference = String(formData.get("reference") ?? "").trim();
    if (!/^HTG-[A-Za-z0-9_-]{20,40}$/.test(reference)) {
      setError("Enter the booking reference exactly as shown in your request message.");
      return;
    }
    router.push(`/booking/${encodeURIComponent(reference)}`);
  }
  return <form action={lookup} className="mt-6 flex flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="booking-reference">Booking reference</label><input id="booking-reference" name="reference" required placeholder="HTG-…" className="h-12 min-w-0 flex-1 rounded-lg border border-slate-300 px-4 outline-none focus:border-[#b91c1c]" />{error && <p role="alert" className="text-sm text-red-700 sm:basis-full">{error}</p>}<button className="rounded-lg bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white">Find booking</button></form>;
}