import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { isBookingStorageConfigured, supabaseRequest } from "@/lib/booking-store";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const challenge = url.searchParams.get("hub.challenge");
  if (url.searchParams.get("hub.mode") !== "subscribe" || !challenge || !process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN || url.searchParams.get("hub.verify_token") !== process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN) {
    return new Response("Forbidden", { status: 403 });
  }
  return new Response(challenge, { status: 200, headers: { "Content-Type": "text/plain" } });
}

export async function POST(request: Request) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  const signature = request.headers.get("x-hub-signature-256") ?? "";
  const raw = await request.text();
  if (!secret || !/^sha256=[a-f0-9]{64}$/i.test(signature)) return new Response("Unauthorized", { status: 401 });
  const expected = `sha256=${createHmac("sha256", secret).update(raw).digest("hex")}`;
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return new Response("Unauthorized", { status: 401 });
  if (!isBookingStorageConfigured()) return new Response("Unavailable", { status: 503 });
  const payload = JSON.parse(raw) as { entry?: { changes?: { value?: { statuses?: { id: string; status: string; errors?: { title?: string; message?: string }[] }[] } }[] }[] };
  const updates = (payload.entry ?? []).flatMap((entry) => (entry.changes ?? []).flatMap((change) => change.value?.statuses ?? []));
  await Promise.all(updates.map((update) => {
    const status = update.status === "read" ? "READ" : update.status === "delivered" ? "DELIVERED" : update.status === "failed" ? "FAILED" : update.status === "sent" ? "ACCEPTED" : null;
    if (!status) return Promise.resolve();
    const error = update.errors?.map((item) => item.message ?? item.title).filter(Boolean).join("; ") ?? "";
    return supabaseRequest(`booking_notification_logs?provider_message_id=eq.${encodeURIComponent(update.id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status, last_error: error, updated_at: new Date().toISOString() }),
    });
  }));
  return NextResponse.json({ received: updates.length });
}