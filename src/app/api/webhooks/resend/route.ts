import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { isBookingStorageConfigured, supabaseRequest } from "@/lib/booking-store";

export async function POST(request: Request) {
  const secretValue = process.env.RESEND_WEBHOOK_SECRET;
  const eventId = request.headers.get("svix-id") ?? "";
  const timestamp = request.headers.get("svix-timestamp") ?? "";
  const signatures = request.headers.get("svix-signature") ?? "";
  const raw = await request.text();
  if (!secretValue || !eventId || !/^\d+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return new Response("Unauthorized", { status: 401 });
  const secret = Buffer.from(secretValue.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", secret).update(`${eventId}.${timestamp}.${raw}`).digest("base64");
  const valid = signatures.split(" ").some((part) => {
    const [version, value] = part.split(",");
    return version === "v1" && value && value.length === expected.length && timingSafeEqual(Buffer.from(value), Buffer.from(expected));
  });
  if (!valid) return new Response("Unauthorized", { status: 401 });
  if (!isBookingStorageConfigured()) return new Response("Unavailable", { status: 503 });
  const payload = JSON.parse(raw) as { type?: string; data?: { email_id?: string; id?: string } };
  const providerId = payload.data?.email_id ?? payload.data?.id;
  if (!providerId) return NextResponse.json({ received: true });
  const status = payload.type === "email.delivered" ? "DELIVERED" : payload.type === "email.bounced" || payload.type === "email.complained" ? "FAILED" : null;
  if (status) await supabaseRequest(`booking_notification_logs?provider_message_id=eq.${encodeURIComponent(providerId)}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ status, last_error: status === "FAILED" ? payload.type : "", updated_at: new Date().toISOString() }),
  });
  return NextResponse.json({ received: true });
}