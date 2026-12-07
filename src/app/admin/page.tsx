import { Suspense } from "react";
import { AdminBookingList } from "@/components/AdminBookingList";
import { AdminLogoutButton } from "@/components/AdminLogoutButton";
import { CatalogSeedButton } from "@/components/CatalogSeedButton";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { getAdminSession } from "@/lib/admin-auth";
import { isBookingStorageConfigured, supabaseRequest, type StoredBooking } from "@/lib/booking-store";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Administration",
  robots: { index: false, follow: false },
};

type StatusHistory = { booking_id: string; previous_status: string | null; new_status: string; actor: string; note: string; created_at: string };
type NotificationLog = { booking_id: string; kind: string; channel: string; status: string; attempts: number; last_error: string; updated_at: string };

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase text-[#b91c1c]">Administration</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Booking management</h1>
      <Suspense fallback={<p className="mt-8 text-slate-600">Loading booking management…</p>}><AdminContent /></Suspense>
    </section>
  );
}

async function AdminContent() {
  const session = await getAdminSession();
  return !session ? <div className="mt-8 max-w-md border-y border-slate-200 py-6"><p className="text-sm text-slate-600">Administrator sign-in is required to access customer booking details.</p><AdminLoginForm /></div> : !isBookingStorageConfigured() ? <p className="mt-8 text-slate-600">Booking storage is not configured.</p> : <><div className="mt-5 flex flex-wrap justify-between gap-3"><CatalogSeedButton /><AdminLogoutButton /></div><AdminData /></>;
}

async function AdminData() {
  const select = "id,reference,booking_kind,package_slug,service_slug,package_snapshot,departure_date,return_date,adults,children,rooms,service_quantity,customer_name,customer_email,email_verification_token_hash,email_verified_at,customer_phone,pickup_location,preferred_transport,accommodation_preference,special_requirements,add_ons,estimated_amount,status,payment_status,admin_notes,created_at,updated_at";
  const bookings = await supabaseRequest<StoredBooking[]>(`booking_requests?select=${select}&order=created_at.desc&limit=100`).catch(() => []);
  const ids = bookings.map((booking) => booking.id);
  const [statusRows, notificationRows] = ids.length ? await Promise.all([
    supabaseRequest<StatusHistory[]>(`booking_status_history?select=booking_id,previous_status,new_status,actor,note,created_at&booking_id=in.(${ids.join(",")})&order=created_at.desc`).catch(() => []),
    supabaseRequest<NotificationLog[]>(`booking_notification_logs?select=booking_id,kind,channel,status,attempts,last_error,updated_at&booking_id=in.(${ids.join(",")})&order=updated_at.desc`).catch(() => []),
  ]) : [[], []];
  const histories = statusRows.reduce<Record<string, StatusHistory[]>>((result, item) => { (result[item.booking_id] ??= []).push(item); return result; }, {});
  const deliveryLogs = notificationRows.reduce<Record<string, NotificationLog[]>>((result, item) => { (result[item.booking_id] ??= []).push(item); return result; }, {});
  return <div className="mt-8"><AdminBookingList bookings={bookings} histories={histories} deliveryLogs={deliveryLogs} /></div>;
}