import "server-only";

import { supabaseRequest, type StoredBooking } from "@/lib/booking-store";
import { siteConfig } from "@/lib/config";

type NotificationKind = "NEW_REQUEST" | "CONFIRMED" | "CUSTOMER_CONFIRMED" | "REJECTED" | "CANCELLED";
type NotificationChannel = "email" | "whatsapp";

function publicSiteOrigin() {
  if (siteConfig.siteUrl) return siteConfig.siteUrl;
  if (process.env.NODE_ENV === "production") throw new Error("Set NEXT_PUBLIC_SITE_URL to the production origin to send booking links.");
  return "http://localhost:3000";
}

function formatTravelDates(booking: StoredBooking) {
  return booking.return_date ? `${booking.departure_date} to ${booking.return_date}` : booking.departure_date;
}

function travellerCount(booking: StoredBooking) {
  return `${booking.adults + booking.children} (${booking.adults} adults, ${booking.children} children)`;
}

async function sendEmail(booking: StoredBooking, kind: NotificationKind, recipient: string, idempotencyKey: string) {
  const siteOrigin = publicSiteOrigin();
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    if (process.env.NODE_ENV !== "production") return "development-mock";
    throw new Error("Email provider is not configured (RESEND_API_KEY and RESEND_FROM_EMAIL required).");
  }
  const requestType = booking.booking_kind === "WATER_EXPERIENCE" ? "Water experience" : "Tour package";
  const status = kind === "NEW_REQUEST" ? "PENDING REQUEST" : kind.includes("CONFIRMED") ? "CONFIRMED" : kind;
  const subject = kind === "NEW_REQUEST"
    ? `New ${requestType} Request – ${booking.reference}`
    : kind === "CONFIRMED"
      ? `Confirmed ${requestType} – ${booking.reference}`
      : kind === "CUSTOMER_CONFIRMED"
      ? `Your ${requestType} is Confirmed – ${booking.reference}`
      : `${requestType} ${kind.toLowerCase()} – ${booking.reference}`;
  const text = [
    `Status: ${status}`,
    `Booking reference: ${booking.reference}`,
    `${requestType}: ${booking.package_snapshot.title}`,
    `Customer: ${booking.customer_name}`,
    `Email: ${booking.customer_email}`,
    `Phone: ${booking.customer_phone}`,
    `Travel dates: ${formatTravelDates(booking)}`,
    `Travellers: ${travellerCount(booking)}`,
    booking.booking_kind === "WATER_EXPERIENCE" ? `Boats/groups requested: ${booking.service_quantity}` : "",
    `Pickup: ${booking.pickup_location}`,
    `Transport: ${booking.preferred_transport}`,
    `Accommodation: ${booking.accommodation_preference}`,
    `Add-ons: ${booking.add_ons.join(", ") || "None"}`,
    `Estimated amount: ${booking.estimated_amount === null ? "Not configured; quote required" : `INR ${booking.estimated_amount.toLocaleString("en-IN")}`}`,
    kind.includes("CONFIRMED") ? `Inclusions: ${booking.package_snapshot.inclusions.join(", ")}` : "",
    kind.includes("CONFIRMED") ? `Cancellation: ${booking.package_snapshot.cancellationPolicy}` : "",
    kind === "CUSTOMER_CONFIRMED" ? `Booking lookup: ${siteOrigin}/booking/${booking.reference}` : "",
    `Manage bookings: ${siteOrigin}/admin`,
  ].filter(Boolean).join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
    body: JSON.stringify({ from, to: [recipient], subject, text }),
  });
  const result = await response.json().catch(() => ({})) as { id?: string; message?: string };
  if (!response.ok) throw new Error(result.message ?? `Email provider returned ${response.status}.`);
  return result.id ?? "accepted";
}

async function sendWhatsApp(booking: StoredBooking, kind: NotificationKind) {
  const siteOrigin = publicSiteOrigin();
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  if (!token || !phoneNumberId || !templateName) {
    if (process.env.NODE_ENV !== "production") return "development-mock";
    throw new Error("WhatsApp Cloud API requires WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID and an approved WHATSAPP_TEMPLATE_NAME.");
  }
  const version = process.env.WHATSAPP_GRAPH_API_VERSION ?? "v22.0";
  const parameters = [
    kind === "NEW_REQUEST" ? (booking.booking_kind === "WATER_EXPERIENCE" ? "New Water Experience Request" : "New Tour Package Request") : "Booking Request Confirmed",
    booking.reference,
    booking.package_snapshot.title,
    booking.customer_name,
    formatTravelDates(booking),
    travellerCount(booking),
    booking.estimated_amount === null ? "Quote required" : `INR ${booking.estimated_amount.toLocaleString("en-IN")}`,
    kind === "NEW_REQUEST" ? "PENDING" : "CONFIRMED",
    `${siteOrigin}/admin`,
  ].map((text) => ({ type: "text", text }));
  const response = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", to: siteConfig.whatsappNumber.replace(/\D/g, ""), type: "template", template: { name: templateName, language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE ?? "en" }, components: [{ type: "body", parameters }] } }),
  });
  const result = await response.json().catch(() => ({})) as { messages?: { id?: string }[]; error?: { message?: string } };
  if (!response.ok) throw new Error(result.error?.message ?? `WhatsApp provider returned ${response.status}.`);
  return result.messages?.[0]?.id ?? "accepted";
}

export async function deliverNotification(booking: StoredBooking, kind: NotificationKind, channel: NotificationChannel) {
  const claim = await supabaseRequest<string | string[]>("rpc/claim_booking_notification", {
    method: "POST",
    body: JSON.stringify({ target_booking: booking.id, notification_kind: kind, notification_channel: channel }),
  });
  const logId = Array.isArray(claim) ? claim[0] : claim;
  if (!logId) return;

  try {
    const messageId = channel === "email"
      ? await sendEmail(booking, kind, kind === "CUSTOMER_CONFIRMED" || kind === "REJECTED" || kind === "CANCELLED" ? booking.customer_email : process.env.ENQUIRY_TO_EMAIL || siteConfig.email, logId)
      : await sendWhatsApp(booking, kind);
    await supabaseRequest(`booking_notification_logs?id=eq.${encodeURIComponent(logId)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status: messageId === "development-mock" ? "MOCK" : "ACCEPTED", provider_message_id: messageId, last_error: "", updated_at: new Date().toISOString() }),
    });
  } catch (error) {
    await supabaseRequest(`booking_notification_logs?id=eq.${encodeURIComponent(logId)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status: "FAILED", last_error: error instanceof Error ? error.message.slice(0, 1000) : "Notification delivery failed.", updated_at: new Date().toISOString() }),
    });
  }
}

export async function notifyNewRequest(booking: StoredBooking) {
  await Promise.all([
    deliverNotification(booking, "NEW_REQUEST", "email"),
    deliverNotification(booking, "NEW_REQUEST", "whatsapp"),
  ]);
}

export async function notifyStatusChange(booking: StoredBooking) {
  if (booking.status === "CONFIRMED") {
    await Promise.all([
      deliverNotification(booking, "CUSTOMER_CONFIRMED", "email"),
      deliverNotification(booking, "CONFIRMED", "whatsapp"),
      deliverNotification(booking, "CONFIRMED", "email"),
    ]);
    return;
  }
  if (booking.status === "REJECTED" || booking.status === "CANCELLED") {
    await deliverNotification(booking, booking.status, "email");
  }
}

export async function sendEmailVerification(booking: StoredBooking, verificationToken: string) {
  const claim = await supabaseRequest<string | string[]>("rpc/claim_booking_notification", {
    method: "POST",
    body: JSON.stringify({ target_booking: booking.id, notification_kind: "VERIFY_EMAIL", notification_channel: "email" }),
  });
  const logId = Array.isArray(claim) ? claim[0] : claim;
  if (!logId) return;
  try {
    const verificationUrl = `${publicSiteOrigin()}/booking/verify/${encodeURIComponent(verificationToken)}`;
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if ((!apiKey || !from) && process.env.NODE_ENV === "production") throw new Error("Email provider is not configured.");
    if (!apiKey || !from) console.info("Development email verification link:", verificationUrl);
    const messageId = !apiKey || !from ? "development-mock" : await (async () => {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": logId },
        body: JSON.stringify({
          from,
          to: [booking.customer_email],
          subject: `Verify your email for booking request ${booking.reference}`,
          text: `Hello ${booking.customer_name},\n\nVerify this email address to allow the travel team to confirm your booking request: ${verificationUrl}\n\nThis link expires in 24 hours. Your request remains pending until reviewed and confirmed.`,
        }),
      });
      const result = await response.json().catch(() => ({})) as { id?: string; message?: string };
      if (!response.ok) throw new Error(result.message ?? `Email provider returned ${response.status}.`);
      return result.id ?? "accepted";
    })();
    await supabaseRequest(`booking_notification_logs?id=eq.${encodeURIComponent(logId)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status: messageId === "development-mock" ? "MOCK" : "ACCEPTED", provider_message_id: messageId, last_error: "", updated_at: new Date().toISOString() }),
    });
  } catch (error) {
    await supabaseRequest(`booking_notification_logs?id=eq.${encodeURIComponent(logId)}`, {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({ status: "FAILED", last_error: error instanceof Error ? error.message.slice(0, 1000) : "Verification email failed.", updated_at: new Date().toISOString() }),
    });
  }
}