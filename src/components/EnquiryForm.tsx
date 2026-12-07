"use client";

import { useState } from "react";

const fieldClass = "rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]";
const labelClass = "flex flex-col gap-2 text-sm text-slate-600";

// Extra inputs passed as children are emailed using their `name` as the label.
export function EnquiryForm({ source, submitLabel = "Send Enquiry", className = "grid gap-4 md:grid-cols-2", children }: { source: string; submitLabel?: string; className?: string; children?: React.ReactNode }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const { name, phone, email, website, ...fields } = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source, name, phone, email, website, fields }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message);
      form.reset();
      setStatus({ ok: true, message: "Thank you. Your enquiry has been sent and our team will contact you." });
    } catch (error) {
      setStatus({ ok: false, message: error instanceof Error && error.message ? error.message : "We could not send your enquiry. Please try again." });
    }
    setSending(false);
  }

  return (
    <form onSubmit={submit} className={className}>
      <label className={labelClass}><span>Name</span><input required minLength={2} maxLength={100} name="name" autoComplete="name" className={fieldClass} placeholder="Your name" /></label>
      <label className={labelClass}><span>Phone</span><input required type="tel" minLength={8} maxLength={32} name="phone" autoComplete="tel" className={fieldClass} placeholder="+91 ..." /></label>
      <label className={labelClass}><span>Email (optional)</span><input type="email" maxLength={254} name="email" autoComplete="email" className={fieldClass} placeholder="Your email" /></label>
      {children}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
      <button disabled={sending} type="submit" className="col-span-full mt-auto justify-self-start rounded-full bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#991b1b] disabled:opacity-60">{sending ? "Sending…" : submitLabel}</button>
      {status && <p role={status.ok ? "status" : "alert"} className={`col-span-full rounded-lg px-4 py-3 text-sm ${status.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>{status.message}</p>}
    </form>
  );
}
