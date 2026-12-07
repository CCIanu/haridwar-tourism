import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { isBookingStorageConfigured, supabaseRequest, type StoredBooking } from "@/lib/booking-store";

export async function POST(request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!isBookingStorageConfigured() || !/^[A-Za-z0-9_-]{40,50}$/.test(token)) return NextResponse.json({ message: "This verification link is invalid or expired." }, { status: 400 });
  try {
    const verificationResult = await supabaseRequest<StoredBooking | StoredBooking[]>("rpc/verify_booking_email", {
      method: "POST",
      body: JSON.stringify({ token_hash: createHash("sha256").update(token).digest("hex") }),
    });
    const booking = Array.isArray(verificationResult) ? verificationResult[0] : verificationResult;
    return NextResponse.json({ reference: booking.reference });
  } catch {
    return NextResponse.json({ message: "This verification link is invalid or expired." }, { status: 400 });
  }
}