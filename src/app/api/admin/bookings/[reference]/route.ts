import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { notifyStatusChange } from "@/lib/booking-notifications";
import { isBookingStorageConfigured, supabaseRequest, type StoredBooking } from "@/lib/booking-store";

export async function PATCH(request: Request, { params }: { params: Promise<{ reference: string }> }) {
  if (!await getAdminSession()) return NextResponse.json({ message: "Administrator sign-in required." }, { status: 401 });
  if (!isBookingStorageConfigured()) return NextResponse.json({ message: "Booking storage is not configured." }, { status: 503 });
  const { reference } = await params;
  if (!/^HTG-[A-Za-z0-9_-]{20,40}$/.test(reference)) return NextResponse.json({ message: "Invalid booking reference." }, { status: 400 });
  const input = await request.json().catch(() => ({})) as { status?: unknown; adminNotes?: unknown };
  const allowed = ["PENDING", "CONFIRMED", "REJECTED", "CANCELLED"];
  if (typeof input.status !== "string" || !allowed.includes(input.status)) return NextResponse.json({ message: "Invalid booking status." }, { status: 400 });
  const adminNotes = typeof input.adminNotes === "string" ? input.adminNotes.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 1000) : "";

  try {
    const [current] = await supabaseRequest<StoredBooking[]>(`booking_requests?select=*&reference=eq.${encodeURIComponent(reference)}&limit=1`);
    if (!current) return NextResponse.json({ message: "Booking not found." }, { status: 404 });
    const updatedResult = await supabaseRequest<StoredBooking | StoredBooking[]>("rpc/transition_booking", {
      method: "POST",
      body: JSON.stringify({ booking_reference: reference, next_status: input.status, admin_actor: process.env.ADMIN_EMAIL, admin_note: adminNotes }),
    });
    const updated = Array.isArray(updatedResult) ? updatedResult[0] : updatedResult;
    if (updated.status !== current.status) {
      try { await notifyStatusChange(updated); } catch (error) { console.error("Booking status notification failed", error); }
    }
    return NextResponse.json({ reference: updated.reference, status: updated.status });
  } catch (error) {
    const detail = error instanceof Error ? error.message : "";
    if (detail.includes("booking_not_found")) return NextResponse.json({ message: "Booking not found." }, { status: 404 });
    if (detail.includes("invalid_status_transition")) return NextResponse.json({ message: "This status transition is not allowed." }, { status: 409 });
    if (detail.includes("booking_email_not_verified")) return NextResponse.json({ message: "Verify the customer email before confirming this booking." }, { status: 409 });
    console.error("Booking status update failed", error);
    return NextResponse.json({ message: "Could not update this booking." }, { status: 503 });
  }
}