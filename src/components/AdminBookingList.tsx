"use client";

import { useState } from "react";
import type { StoredBooking } from "@/lib/booking-store";

type History = { previous_status: string | null; new_status: string; actor: string; note: string; created_at: string };
type DeliveryLog = { kind: string; channel: string; status: string; attempts: number; last_error: string; updated_at: string };

export function AdminBookingList({ bookings, histories, deliveryLogs }: { bookings: StoredBooking[]; histories: Record<string, History[]>; deliveryLogs: Record<string, DeliveryLog[]> }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState("");

  async function update(reference: string, status: string, adminNotes: string) {
    setBusy(reference);
    const response = await fetch(`/api/admin/bookings/${encodeURIComponent(reference)}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status, adminNotes }) });
    const result = await response.json().catch(() => ({})) as { message?: string };
    if (!response.ok) setMessage(result.message ?? "Status update failed.");
    else window.location.reload();
    setBusy("");
  }

  async function retry(reference: string) {
    setBusy(reference);
    const response = await fetch("/api/admin/notifications/retry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reference }) });
    const result = await response.json().catch(() => ({})) as { message?: string };
    if (!response.ok) setMessage(result.message ?? "Retry failed.");
    else window.location.reload();
    setBusy("");
  }

  return <div className="space-y-5">{message && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{message}</p>}{bookings.length === 0 && <p className="py-12 text-center text-slate-600">No booking requests yet.</p>}{bookings.map((booking) => {
    const failed = (deliveryLogs[booking.id] ?? []).some((item) => item.status === "FAILED" || item.status === "QUEUED");
    const needsVerification = booking.status === "PENDING" && !booking.email_verified_at;
    return <article key={booking.id} className="border-y border-slate-200 py-5">
      <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase text-[#9f3028]">{booking.booking_kind === "WATER_EXPERIENCE" ? "Water experience enquiry" : "Tour package request"} · {booking.reference} · {booking.status}</p><h2 className="mt-1 text-xl font-bold text-slate-900">{booking.package_snapshot.title}</h2><p className="mt-1 text-sm text-slate-600">{booking.customer_name} · {booking.customer_email} · {booking.customer_phone}</p></div><p className="text-xs text-slate-500">Received {new Date(booking.created_at).toLocaleString("en-IN")}</p></div>
      <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-4"><p><strong>Dates:</strong> {booking.departure_date}{booking.return_date ? ` to ${booking.return_date}` : ""}</p><p><strong>Travellers:</strong> {booking.adults + booking.children}</p>{booking.booking_kind === "WATER_EXPERIENCE" && <p><strong>Boats/groups:</strong> {booking.service_quantity}</p>}<p><strong>Email:</strong> {booking.email_verified_at ? "Verified" : "Not verified"}</p><p><strong>Pickup:</strong> {booking.pickup_location}</p><p><strong>Estimate:</strong> {booking.estimated_amount === null ? "Quote required" : `₹${booking.estimated_amount.toLocaleString("en-IN")}`}</p><p><strong>Transport:</strong> {booking.preferred_transport}</p><p><strong>Stay:</strong> {booking.accommodation_preference}</p><p><strong>Add-ons:</strong> {booking.add_ons.join(", ") || "None"}</p><p><strong>Payment:</strong> {booking.payment_status}</p></div>
      {booking.special_requirements && <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700"><strong>Requirements:</strong> {booking.special_requirements}</p>}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto]">
        <label className="text-xs font-semibold uppercase text-slate-500">Admin notes<textarea defaultValue={booking.admin_notes} maxLength={1000} id={`notes-${booking.reference}`} rows={2} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal normal-case text-slate-800" /></label>
        <div className="flex flex-wrap items-end gap-2">{booking.status === "PENDING" && <>{["CONFIRMED", "REJECTED", "CANCELLED"].map((status) => <button key={status} disabled={busy === booking.reference || status === "CONFIRMED" && !booking.email_verified_at} title={status === "CONFIRMED" && !booking.email_verified_at ? "Customer must verify their email first" : undefined} onClick={() => update(booking.reference, status, (document.getElementById(`notes-${booking.reference}`) as HTMLTextAreaElement).value)} className={`rounded-lg px-3 py-2 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${status === "CONFIRMED" ? "bg-emerald-700 text-white" : "border border-slate-300 text-slate-700"}`}>{status}</button>)}</>}{booking.status === "CONFIRMED" && <button disabled={busy === booking.reference} onClick={() => update(booking.reference, "CANCELLED", (document.getElementById(`notes-${booking.reference}`) as HTMLTextAreaElement).value)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700">CANCELLED</button>}{failed && <button disabled={busy === booking.reference} onClick={() => retry(booking.reference)} className="rounded-lg border border-amber-500 px-3 py-2 text-xs font-semibold text-amber-900">Retry failed notifications</button>}{needsVerification && <button disabled={busy === booking.reference} onClick={() => retry(booking.reference)} className="rounded-lg border border-amber-500 px-3 py-2 text-xs font-semibold text-amber-900">Resend verification email</button>}</div>
      </div>
      <div className="mt-4 grid gap-5 border-t border-slate-100 pt-3 sm:grid-cols-2"><div><p className="text-xs font-semibold uppercase text-slate-500">Status history</p><ul className="mt-2 space-y-1 text-xs text-slate-600">{(histories[booking.id] ?? []).map((item, index) => <li key={`${item.new_status}-${item.created_at}-${index}`}>{item.new_status} · {new Date(item.created_at).toLocaleString("en-IN")} · {item.actor}{item.note ? ` · ${item.note}` : ""}</li>)}</ul></div><div><p className="text-xs font-semibold uppercase text-slate-500">Notifications</p><ul className="mt-2 space-y-1 text-xs text-slate-600">{(deliveryLogs[booking.id] ?? []).map((item, index) => <li key={`${item.kind}-${item.channel}-${index}`}>{item.kind} / {item.channel}: {item.status} ({item.attempts}){item.last_error ? ` · ${item.last_error}` : ""}</li>)}</ul></div></div>
    </article>;
  })}</div>;
}