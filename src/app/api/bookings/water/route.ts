import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { notifyNewRequest, sendEmailVerification } from "@/lib/booking-notifications";
import { clientAddress, hashClientAddress } from "@/lib/admin-auth";
import { isBookingStorageConfigured, supabaseRequest, type StoredBooking } from "@/lib/booking-store";
import { isEnquiryEmailConfigured, sendEnquiryEmail } from "@/lib/enquiry-email";
import { getWaterPackage } from "@/lib/destinations";
import { waterDestinationNames } from "@/lib/water-destinations";
import { estimateWaterPackagePrice } from "@/lib/water-package-pricing";
import { validateWaterBookingInput } from "@/lib/water-booking-validation";

export async function POST(request: Request) {
  const emailOnly = !isBookingStorageConfigured();
  if (emailOnly && !isEnquiryEmailConfigured()) return NextResponse.json({ message: "Booking requests are temporarily unavailable." }, { status: 503 });
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== request.headers.get("host")) return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
    } catch {
      return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
    }
  }

  let input: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 12000) return NextResponse.json({ message: "Request is too large." }, { status: 413 });
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
    input = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const serviceSlug = typeof input.serviceSlug === "string" ? input.serviceSlug : "";
  const destination = typeof input.destination === "string" ? input.destination : "";
  const waterPackage = getWaterPackage(destination, serviceSlug);
  if (!waterPackage || waterPackage.availabilityStatus === "unavailable") return NextResponse.json({ message: "This service is not accepting enquiries." }, { status: 400 });
  const validation = validateWaterBookingInput(input, new Date().toISOString().slice(0, 10), waterPackage.activityType === "river-rafting");
  if (!validation.valid) {
    return NextResponse.json({ message: "Check the required details and try again." }, { status: 400 });
  }
  const submission = validation.value;
  const estimate = estimateWaterPackagePrice({ waterPackage, adults: submission.adults, children: submission.children, quantity: submission.quantity });

  const reference = `HTG-${randomBytes(18).toString("base64url")}`;
  const verificationToken = randomBytes(32).toString("base64url");
  const lookupHash = createHash("sha256").update(reference).digest("hex");
  const verificationHash = createHash("sha256").update(verificationToken).digest("hex");
  const specialRequirements = [
    `Preferred time: ${submission.preferredTime}`,
    `Requested boats/groups: ${submission.quantity}`,
    submission.childrenAges ? `Children's ages: ${submission.childrenAges}` : "",
    submission.languagePreference ? `Language preference: ${submission.languagePreference}` : "",
    submission.raftingEligibility ? `Rafting participant age details: ${submission.raftingEligibility.participantAgeDetails}` : "",
    submission.raftingEligibility ? `Rafting participant weight range: ${submission.raftingEligibility.weightRange}` : "",
    submission.raftingEligibility ? `Swimming ability: ${submission.raftingEligibility.swimmingAbility}` : "",
    submission.raftingEligibility ? "Eligibility details submitted with customer consent." : "",
    submission.specialRequirements,
  ].filter(Boolean).join("\n");

  if (emailOnly) {
    try {
      await sendEnquiryEmail(`Water experience enquiry: ${waterPackage.title}`, [["Experience", waterPackage.title], ["Destination", waterDestinationNames[waterPackage.destination]], ["Name", submission.customerName], ["Phone", submission.customerPhone], ["Email", submission.customerEmail], ["Date", submission.departureDate], ["Adults", submission.adults], ["Children", submission.children], ["Boarding point", submission.boardingPoint], ["Details", `\n${specialRequirements}`]], submission.customerEmail);
      return NextResponse.json({ emailed: true }, { status: 201 });
    } catch (error) {
      console.error("Water experience enquiry email failed", error);
      return NextResponse.json({ message: "We could not send your enquiry. Please try again later." }, { status: 503 });
    }
  }

  try {
    const bookingResult = await supabaseRequest<StoredBooking | StoredBooking[]>("rpc/create_water_booking_request", {
      method: "POST",
      body: JSON.stringify({
        client_hash: hashClientAddress(clientAddress(request)),
        payload: {
          reference,
          idempotency_key: submission.idempotencyKey,
          lookup_token_hash: lookupHash,
          service_slug: waterPackage.slug,
          package_snapshot: {
            title: waterPackage.title,
            destinations: [waterDestinationNames[waterPackage.destination]],
            inclusions: waterPackage.inclusions,
            cancellationPolicy: waterPackage.cancellationPolicy,
            bookingKind: "WATER_EXPERIENCE",
            activity: waterPackage.activityType,
            pricingUnit: waterPackage.pricingUnit,
          },
          service_quantity: submission.quantity,
          departure_date: submission.departureDate,
          adults: submission.adults,
          children: submission.children,
          customer_name: submission.customerName,
          customer_email: submission.customerEmail,
          email_verification_token_hash: verificationHash,
          email_verification_expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          customer_phone: submission.customerPhone,
          pickup_location: submission.boardingPoint,
          preferred_transport: "Water experience enquiry",
          accommodation_preference: "Not applicable",
          special_requirements: specialRequirements,
          estimated_amount: estimate?.total ?? null,
          terms_accepted: true,
        },
      }),
    });
    const booking = Array.isArray(bookingResult) ? bookingResult[0] : bookingResult;
    if (!booking) throw new Error("Booking request was not returned from storage.");
    try { await notifyNewRequest(booking); } catch (error) { console.error("Water experience request notification failed", error); }
    if (booking.email_verified_at === null && booking.email_verification_token_hash === verificationHash) {
      try { await sendEmailVerification(booking, verificationToken); } catch (error) { console.error("Water experience email verification delivery failed", error); }
    }
    return NextResponse.json({ reference: booking.reference, status: booking.status }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("rate_limit_exceeded")) return NextResponse.json({ message: "Too many requests. Please wait a minute before trying again." }, { status: 429 });
    console.error("Water experience request could not be saved", error);
    return NextResponse.json({ message: "We could not save your enquiry. Please try again later." }, { status: 503 });
  }
}