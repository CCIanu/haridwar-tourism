"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { estimateWaterPackagePrice } from "@/lib/water-package-pricing";
import type { WaterPackage } from "@/lib/water-package-types";

const fieldClass = "mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-[#9f3028] focus:ring-2 focus:ring-red-100";
const steps = ["Package and date", "Traveller details", "Estimate and submit"];

export function WaterBookingForm({ experience, initialBooking }: { experience: WaterPackage; initialBooking?: { date?: string; adults?: number; children?: number } }) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [adultCount, setAdultCount] = useState(initialBooking?.adults ?? 2);
  const [childCount, setChildCount] = useState(initialBooking?.children ?? 0);
  const [quantity, setQuantity] = useState(1);
  const isRafting = experience.activityType === "river-rafting";
  const estimate = estimateWaterPackagePrice({ waterPackage: experience, adults: adultCount, children: childCount, quantity });

  function advanceStep() {
    const section = formRef.current?.querySelector<HTMLElement>(`[data-step-section="${step}"]`);
    const invalid = section?.querySelector<HTMLElement>("input:invalid, select:invalid, textarea:invalid");
    if (invalid) {
      invalid.focus();
      return;
    }
    setStep((current) => Math.min(3, current + 1));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) {
      advanceStep();
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const submissionKey = idempotencyKey || crypto.randomUUID();
      if (!idempotencyKey) setIdempotencyKey(submissionKey);
      const formData = new FormData(event.currentTarget);
      const raftingEligibility = isRafting ? {
        participantAgeDetails: formData.get("participantAgeDetails"),
        weightRange: formData.get("weightRange"),
        swimmingAbility: formData.get("swimmingAbility"),
        consent: formData.get("eligibilityConsent") === "on",
      } : undefined;
      const response = await fetch("/api/bookings/water", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: submissionKey,
          destination: experience.destination,
          serviceSlug: experience.slug,
          departureDate: formData.get("departureDate"),
          adults: Number(formData.get("adults")),
          children: Number(formData.get("children")),
          childrenAges: formData.get("childrenAges"),
          customerName: formData.get("customerName"),
          customerEmail: formData.get("customerEmail"),
          customerPhone: formData.get("customerPhone"),
          boardingPoint: formData.get("boardingPoint"),
          preferredTime: formData.get("preferredTime"),
          languagePreference: formData.get("languagePreference"),
          specialRequirements: formData.get("specialRequirements"),
          quantity,
          website: formData.get("website"),
          raftingEligibility,
          eligibilityConsent: formData.get("eligibilityConsent") === "on",
          termsAccepted: formData.get("termsAccepted") === "on",
        }),
      });
      const result = await response.json() as { reference?: string; message?: string; emailed?: boolean };
      if (response.ok && result.emailed) {
        setSent(true);
        return;
      }
      if (!response.ok || !result.reference) throw new Error(result.message ?? "We could not save your enquiry. Please try again.");
      router.push(`/booking/${encodeURIComponent(result.reference)}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "We could not save your enquiry.");
      setSubmitting(false);
    }
  }

  if (sent) return <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">Thank you. Your enquiry has been sent and our team will contact you. This is not a confirmed booking.</p>;

  return (
    <form ref={formRef} onSubmit={submit} className="space-y-6">
      <ol aria-label="Booking enquiry progress" className="grid grid-cols-3 gap-2 border-b border-slate-200 pb-4">
        {steps.map((label, index) => <li key={label} aria-current={step === index + 1 ? "step" : undefined} className={`border-b-2 pb-2 text-xs font-semibold sm:text-sm ${step === index + 1 ? "border-[#9f3028] text-slate-900" : "border-slate-200 text-slate-500"}`}><span className="mr-2">{index + 1}</span>{label}</li>)}
      </ol>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />

      <section data-step-section="1" hidden={step !== 1} className="space-y-5">
        <h2 className="text-xl font-semibold text-slate-900">{experience.title}</h2>
        <p className="text-sm leading-6 text-slate-600">{experience.shortDescription}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Preferred travel date<input required={step === 1} type="date" name="departureDate" min={new Date().toISOString().slice(0, 10)} defaultValue={initialBooking?.date} className={fieldClass} /></label>
          <label className="text-sm font-medium text-slate-700">Preferred time<select required={step === 1} name="preferredTime" defaultValue="" className={fieldClass}><option value="">Choose a time</option><option>Sunrise</option><option>Morning</option><option>Afternoon</option><option>Sunset</option><option>Evening</option><option>Flexible</option></select></label>
        </div>
        <p className="text-sm leading-6 text-slate-600">Availability is not connected to a live operator system. This form requests confirmation only.</p>
      </section>

      <section data-step-section="2" hidden={step !== 2} className="space-y-5">
        <h2 className="text-xl font-semibold text-slate-900">Traveller and contact details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Adults<input required={step === 2} type="number" name="adults" min="1" max={30 - childCount} value={adultCount} onChange={(event) => setAdultCount(Math.max(1, Math.min(30 - childCount, Number(event.target.value) || 1)))} className={fieldClass} /></label>
          <label className="text-sm font-medium text-slate-700">Children<input type="number" name="children" min="0" max={30 - adultCount} value={childCount} onChange={(event) => setChildCount(Math.max(0, Math.min(30 - adultCount, Number(event.target.value) || 0)))} className={fieldClass} /></label>
          <label className="text-sm font-medium text-slate-700 sm:col-span-2">Children&apos;s ages, if applicable<input name="childrenAges" maxLength={80} placeholder="Enter ages for operator eligibility review" className={fieldClass} /><span className="mt-1 block text-xs font-normal text-slate-500">Child eligibility and safety requirements must be confirmed with the operator.</span></label>
          <label className="text-sm font-medium text-slate-700">Full name<input required={step === 2} minLength={2} maxLength={100} name="customerName" autoComplete="name" className={fieldClass} /></label>
          <label className="text-sm font-medium text-slate-700">Email address<input required={step === 2} type="email" maxLength={254} name="customerEmail" autoComplete="email" className={fieldClass} /></label>
          <label className="text-sm font-medium text-slate-700">Mobile with country code<input required={step === 2} type="tel" name="customerPhone" placeholder="+91 9876543210" autoComplete="tel" className={fieldClass} /></label>
          <label className="text-sm font-medium text-slate-700">Language preference<input maxLength={60} name="languagePreference" placeholder="Optional" className={fieldClass} /></label>
          <label className="text-sm font-medium text-slate-700 sm:col-span-2">Boarding or meeting point<input required={step === 2} maxLength={160} name="boardingPoint" defaultValue={experience.boardingPoint ?? experience.meetingPoint ?? ""} className={fieldClass} /></label>
          {(experience.pricingUnit === "per-boat" || experience.pricingUnit === "per-group") && <label className="text-sm font-medium text-slate-700">{experience.pricingUnit === "per-boat" ? "Number of boats requested" : "Number of groups"}<input type="number" name="quantity" min="1" max="10" value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(10, Number(event.target.value) || 1)))} className={fieldClass} /></label>}
        </div>
        {isRafting && <fieldset className="space-y-4 border-y border-amber-300 bg-amber-50/50 p-4">
          <legend className="px-1 text-sm font-semibold text-slate-900">Rafting eligibility information</legend>
          <p className="text-sm leading-6 text-slate-700">An operator must review eligibility. Share age details, an approximate weight range, and swimming ability only for this check. Do not enter medical diagnoses or unrelated health information.</p>
          <label className="block text-sm font-medium text-slate-700">Participant age details<input required={step === 2} name="participantAgeDetails" maxLength={200} placeholder="Ages of all participants" className={fieldClass} /></label>
          <label className="block text-sm font-medium text-slate-700">Approximate participant weight range<input required={step === 2} name="weightRange" maxLength={100} placeholder="Approximate range in kg" className={fieldClass} /></label>
          <label className="block text-sm font-medium text-slate-700">Swimming ability<select required={step === 2} name="swimmingAbility" defaultValue="" className={fieldClass}><option value="">Choose one</option><option value="can-swim">Can swim</option><option value="cannot-swim">Cannot swim</option><option value="unsure">Not sure</option></select></label>
          <label className="flex items-start gap-3 text-sm leading-6 text-slate-700"><input required={step === 2} type="checkbox" name="eligibilityConsent" className="mt-1 h-4 w-4 shrink-0 accent-[#9f3028]" /><span>I consent to sharing these rafting eligibility details with the travel team and operator solely to assess this enquiry.</span></label>
        </fieldset>}
        <label className="block text-sm font-medium text-slate-700">Special requests<textarea name="specialRequirements" maxLength={1200} rows={4} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#9f3028]" /></label>
        <label className="flex items-start gap-3 text-sm leading-6 text-slate-600"><input required={step === 2} type="checkbox" name="termsAccepted" className="mt-1 h-4 w-4 shrink-0 accent-[#9f3028]" /><span>I accept the <Link href="/terms" className="font-semibold text-[#9f3028] underline">booking terms</Link> and <Link href="/privacy-policy" className="font-semibold text-[#9f3028] underline">privacy policy</Link>. I understand this is an enquiry, not a reservation.</span></label>
      </section>

      <section data-step-section="3" hidden={step !== 3} className="space-y-5">
        <h2 className="text-xl font-semibold text-slate-900">Price estimate and submission</h2>
        {estimate ? <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm"><div className="flex justify-between gap-4 py-3"><dt>Base price · {estimate.pricingUnit.replace("-", " ")} × {estimate.quantity}</dt><dd className="font-semibold">{estimate.currency} {estimate.subtotal.toLocaleString("en-IN")}</dd></div><div className="flex justify-between gap-4 py-3"><dt>Taxes / extra fees</dt><dd>Not configured</dd></div><div className="flex justify-between gap-4 py-3 font-semibold"><dt>Estimated total</dt><dd>{estimate.currency} {estimate.total.toLocaleString("en-IN")}</dd></div></dl> : <div className="border-y border-amber-300 bg-amber-50/60 p-4 text-sm leading-6 text-slate-700">Price to be confirmed at booking. A total cannot be calculated until the package, price, and pricing unit are verified. No amount will be charged or estimated here.</div>}
        <p className="text-sm leading-6 text-slate-600">Booking advance: {experience.bookingAdvance.status === "unconfigured" ? "Not configured" : `${experience.bookingAdvance.status}${experience.bookingAdvance.amount !== undefined ? ` · INR ${experience.bookingAdvance.amount.toLocaleString("en-IN")}` : ""}`}</p>
        <p className="text-sm leading-6 text-slate-600">Cancellation: {experience.cancellationPolicy}</p>
        <p className="border-l-2 border-amber-500 pl-3 text-sm leading-6 text-slate-600">Your request will be stored as pending and awaits team/operator confirmation. Submitting does not reserve a place or charge payment.</p>
      </section>

      {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <div className="flex gap-3">
        {step > 1 && <button type="button" onClick={() => setStep((current) => current - 1)} className="min-h-12 flex-1 rounded-lg border border-slate-300 px-4 font-semibold text-slate-800">Back</button>}
        {step < 3 ? <button type="button" onClick={advanceStep} className="min-h-12 flex-1 rounded-lg bg-[#9f3028] px-5 font-semibold text-white hover:bg-[#81251f]">Continue</button> : <button disabled={submitting} type="submit" className="min-h-12 flex-1 rounded-lg bg-[#9f3028] px-5 font-semibold text-white hover:bg-[#81251f] disabled:cursor-wait disabled:opacity-60">{submitting ? "Submitting enquiry…" : "Send booking enquiry"}</button>}
      </div>
    </form>
  );
}