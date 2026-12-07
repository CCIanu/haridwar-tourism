import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { notifyNewRequest, notifyStatusChange, sendEmailVerification } from "@/lib/booking-notifications";
import { isBookingStorageConfigured, supabaseRequest, type StoredBooking } from "@/lib/booking-store";

export async function POST(request: Request) {
  if (!await getAdminSession()) return NextResponse.json({ message: "Administrator sign-in required." }, { status: 401 });
  if (!isBookingStorageConfigured()) return NextResponse.json({ message: "Booking storage is not configured." }, { status: 503 });
  const input = await request.json().catch(() => ({})) as { reference?: unknown };
  const reference = typeof input.reference === "string" ? input.reference : "";
  if (!/^HTG-[A-Za-z0-9_-]{20,40}$/.test(reference)) return NextResponse.json({ message: "Invalid booking reference." }, { status: 400 });
  const [booking] = await supabaseRequest<StoredBooking[]>(`booking_requests?select=*&reference=eq.${encodeURIComponent(reference)}&limit=1`).catch(() => []);
  if (!booking) return NextResponse.json({ message: "Booking not found." }, { status: 404 });
  try {
    if (booking.status === "PENDING" && !booking.email_verified_at) {
      const verificationToken = randomBytes(32).toString("base64url");
      const updated = await supabaseRequest<StoredBooking[]>(`booking_requests?id=eq.${encodeURIComponent(booking.id)}&status=eq.PENDING`, {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ email_verification_token_hash: createHash("sha256").update(verificationToken).digest("hex"), email_verification_expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() }),
      });
      await supabaseRequest(`booking_notification_logs?booking_id=eq.${encodeURIComponent(booking.id)}&kind=eq.VERIFY_EMAIL&channel=eq.email`, {
        method: "PATCH",
        headers: { Prefer: "return=minimal" },
        body: JSON.stringify({ status: "FAILED", last_error: "Administrator requested a new verification link.", updated_at: new Date().toISOString() }),
      });
      if (updated[0]) await sendEmailVerification(updated[0], verificationToken);
    }
    if (booking.status === "PENDING") await notifyNewRequest(booking);
    else await notifyStatusChange(booking);
    return NextResponse.json({ ok: true, message: "Retry attempted. Check delivery status below." });
  } catch (error) {
    console.error("Notification retry failed", error);
    return NextResponse.json({ message: "Could not retry notification delivery." }, { status: 503 });
  }
}