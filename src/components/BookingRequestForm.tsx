"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { RegionalTourPackage } from "@/lib/regional-data";

const fieldClass = "mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#b91c1c] focus:ring-2 focus:ring-red-100";

export function BookingRequestForm({ packageItem }: { packageItem: RegionalTourPackage }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState("");

  async function submit(formData: FormData) {
    setSubmitting(true);
    setError("");
    try {
      const submissionKey = idempotencyKey || crypto.randomUUID();
      if (!idempotencyKey) setIdempotencyKey(submissionKey);
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: submissionKey,
          packageSlug: packageItem.slug,
          departureDate: formData.get("departureDate"),
          returnDate: formData.get("returnDate"),
          adults: Number(formData.get("adults")),
          children: Number(formData.get("children")),
          rooms: Number(formData.get("rooms")),
          customerName: formData.get("customerName"),
          customerEmail: formData.get("customerEmail"),
          customerPhone: formData.get("customerPhone"),
          pickupLocation: formData.get("pickupLocation"),
          preferredTransport: formData.get("preferredTransport"),
          accommodationPreference: formData.get("accommodationPreference"),
          specialRequirements: formData.get("specialRequirements"),
          addOns: formData.getAll("addOns"),
          termsAccepted: formData.get("termsAccepted") === "on",
        }),
      });
      const result = await response.json() as { reference?: string; message?: string; emailed?: boolean };
      if (response.ok && result.emailed) {
        setSent(true);
        return;
      }
      if (!response.ok || !result.reference) throw new Error(result.message ?? "We could not save your request. Please try again.");
      router.push(`/booking/${encodeURIComponent(result.reference)}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "We could not save your request.");
      setSubmitting(false);
    }
  }

  if (sent) return <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">Thank you. Your enquiry has been sent and our team will contact you. This is not a confirmed booking.</p>;

  return (
    <form action={submit} className="space-y-6">
      <input type="hidden" name="packageSlug" value={packageItem.slug} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">Departure date<input required type="date" name="departureDate" min={new Date().toISOString().slice(0, 10)} className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Return date (optional)<input type="date" name="returnDate" min={new Date().toISOString().slice(0, 10)} className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Adults<input required type="number" name="adults" min="1" max="30" defaultValue="2" className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Children<input type="number" name="children" min="0" max="30" defaultValue="0" className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Rooms<input type="number" name="rooms" min="1" max="20" defaultValue="1" className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Full name<input required minLength={2} maxLength={100} name="customerName" autoComplete="name" className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Email address<input required type="email" maxLength={254} name="customerEmail" autoComplete="email" className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Mobile with country code<input required type="tel" name="customerPhone" placeholder="+91 9876543210" autoComplete="tel" className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Pickup location<input required maxLength={120} name="pickupLocation" className={fieldClass} /></label>
        <label className="text-sm font-medium text-slate-700">Preferred transport<select name="preferredTransport" required className={fieldClass}>{packageItem.transportOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">Accommodation preference<select name="accommodationPreference" required className={fieldClass}><option>No preference</option><option>Budget accommodation request</option><option>Mid-range accommodation request</option><option>Premium accommodation request</option><option>Self-arranged accommodation</option></select></label>
      </div>
      <fieldset>
        <legend className="text-sm font-semibold text-slate-800">Optional services to discuss</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">{packageItem.addOns.map((item) => <label key={item} className="flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" name="addOns" value={item} className="h-4 w-4 accent-[#b91c1c]" />{item}</label>)}</div>
      </fieldset>
      <label className="block text-sm font-medium text-slate-700">Special requirements<textarea name="specialRequirements" maxLength={1200} rows={4} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#b91c1c]" /></label>
      <label className="flex items-start gap-3 text-sm leading-6 text-slate-600"><input required type="checkbox" name="termsAccepted" className="mt-1 h-4 w-4 shrink-0 accent-[#b91c1c]" /><span>I accept the <Link href="/terms" className="font-semibold text-[#b91c1c] underline">booking terms</Link> and <Link href="/privacy-policy" className="font-semibold text-[#b91c1c] underline">privacy policy</Link>. This submits an enquiry only; it does not confirm a booking.</span></label>
      {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <button disabled={submitting} type="submit" className="w-full rounded-lg bg-[#b91c1c] px-5 py-3 font-semibold text-white transition hover:bg-[#991b1b] disabled:cursor-wait disabled:opacity-60">{submitting ? "Submitting request…" : "Submit booking request"}</button>
    </form>
  );
}