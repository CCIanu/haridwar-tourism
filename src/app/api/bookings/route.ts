import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { notifyNewRequest, sendEmailVerification } from "@/lib/booking-notifications";
import { clientAddress, hashClientAddress } from "@/lib/admin-auth";
import { isBookingStorageConfigured, supabaseRequest, type StoredBooking } from "@/lib/booking-store";
import { isEnquiryEmailConfigured, sendEnquiryEmail } from "@/lib/enquiry-email";
import { getRegionalPackage, type RegionalTourPackage } from "@/lib/regional-data";

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, maxLength) : "";
}

function validDate(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  const emailOnly = !isBookingStorageConfigured();
  if (emailOnly && !isEnquiryEmailConfigured()) return NextResponse.json({ message: "Booking requests are temporarily unavailable." }, { status: 503 });
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });

  let input: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 16000) return NextResponse.json({ message: "Request is too large." }, { status: 413 });
    input = JSON.parse(rawBody) as Record<string, unknown>;
  } catch { return NextResponse.json({ message: "Invalid request body." }, { status: 400 }); }

  const packageSlug = typeof input.packageSlug === "string" ? input.packageSlug : "";
  if (!/^[a-z0-9-]{3,100}$/.test(packageSlug)) return NextResponse.json({ message: "This package is not accepting enquiries." }, { status: 400 });
  if (typeof input.idempotencyKey !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.idempotencyKey)) return NextResponse.json({ message: "Invalid submission token." }, { status: 400 });
  let catalogPackage: { slug: string; availability: string; content: RegionalTourPackage } | undefined;
  try {
    const local = emailOnly ? getRegionalPackage(packageSlug) : undefined;
    if (local) catalogPackage = { slug: local.slug, availability: local.availability, content: local };
    else if (!emailOnly) [catalogPackage] = await supabaseRequest<{ slug: string; availability: string; content: RegionalTourPackage }[]>(`tour_packages?select=slug,availability,content&slug=eq.${encodeURIComponent(packageSlug)}&limit=1`);
  } catch {
    return NextResponse.json({ message: "Booking requests are temporarily unavailable." }, { status: 503 });
  }
  const packageItem = catalogPackage?.content;
  if (!catalogPackage || !packageItem || catalogPackage.availability !== "ENQUIRY_ONLY" && catalogPackage.availability !== "AVAILABLE" || packageItem.slug !== packageSlug) {
    return NextResponse.json({ message: "This package is not accepting enquiries." }, { status: 400 });
  }

  const name = cleanText(input.customerName, 100);
  const email = cleanText(input.customerEmail, 254).toLowerCase();
  const phone = cleanText(input.customerPhone, 32).replace(/[\s()-]/g, "");
  const pickup = cleanText(input.pickupLocation, 120);
  const transport = cleanText(input.preferredTransport, 100);
  const accommodation = cleanText(input.accommodationPreference, 100);
  const departure = typeof input.departureDate === "string" ? input.departureDate : "";
  const returned: string | null = input.returnDate === "" || input.returnDate === null || input.returnDate === undefined
    ? null
    : typeof input.returnDate === "string" ? input.returnDate : "invalid";
  const adults = input.adults;
  const children = input.children;
  const rooms = input.rooms;
  const allowedAccommodations = ["No preference", "Budget accommodation request", "Mid-range accommodation request", "Premium accommodation request", "Self-arranged accommodation"];
  const addOns = Array.isArray(input.addOns) ? input.addOns.map((item) => cleanText(item, 100)) : [];
  const validTravellers = Number.isInteger(adults) && Number(adults) >= 1 && Number(adults) <= 30 && Number.isInteger(children) && Number(children) >= 0 && Number(children) <= 30 && Number.isInteger(rooms) && Number(rooms) >= 1 && Number(rooms) <= 20;
  const today = new Date().toISOString().slice(0, 10);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\+[1-9]\d{7,14}$/.test(phone) || !pickup || !validDate(departure) || departure < today || returned !== null && (!validDate(returned) || returned < departure) || !validTravellers || !packageItem.transportOptions.includes(transport) || !allowedAccommodations.includes(accommodation) || !addOns.every((item) => packageItem.addOns.includes(item)) || addOns.length > packageItem.addOns.length || input.termsAccepted !== true) {
    return NextResponse.json({ message: "Check the required details and try again." }, { status: 400 });
  }

  if (emailOnly) {
    try {
      await sendEnquiryEmail(`Tour booking enquiry: ${packageItem.title}`, [["Package", packageItem.title], ["Name", name], ["Phone", phone], ["Email", email], ["Departure", departure], ["Return", returned], ["Adults", adults], ["Children", children], ["Rooms", rooms], ["Pickup", pickup], ["Transport", transport], ["Accommodation", accommodation], ["Add-ons", addOns], ["Special requirements", cleanText(input.specialRequirements, 1200)]], email);
      return NextResponse.json({ emailed: true }, { status: 201 });
    } catch (error) {
      console.error("Booking enquiry email failed", error);
      return NextResponse.json({ message: "We could not send your request. Please try again later." }, { status: 503 });
    }
  }

  const reference = `HTG-${randomBytes(18).toString("base64url")}`;
  const verificationToken = randomBytes(32).toString("base64url");
  const lookupHash = createHash("sha256").update(reference).digest("hex");
  const verificationHash = createHash("sha256").update(verificationToken).digest("hex");
  const estimatedAmount = packageItem.startingPrice === undefined
    ? null
    : packageItem.pricingBasis === "per-person"
      ? packageItem.startingPrice * Number(adults)
      : packageItem.startingPrice;
  const clientHash = hashClientAddress(clientAddress(request));

  try {
    const bookingResult = await supabaseRequest<StoredBooking | StoredBooking[]>("rpc/create_booking_request", {
      method: "POST",
      body: JSON.stringify({
        client_hash: clientHash,
        payload: {
          reference,
          idempotency_key: input.idempotencyKey,
          lookup_token_hash: lookupHash,
          package_slug: packageItem.slug,
          package_snapshot: { title: packageItem.title, destinations: packageItem.destinations, inclusions: packageItem.inclusions, cancellationPolicy: packageItem.cancellationPolicy },
          departure_date: departure,
          return_date: returned,
          adults,
          children,
          rooms,
          customer_name: name,
          customer_email: email,
          email_verification_token_hash: verificationHash,
          email_verification_expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          customer_phone: phone,
          pickup_location: pickup,
          preferred_transport: transport,
          accommodation_preference: accommodation,
          special_requirements: cleanText(input.specialRequirements, 1200),
          add_ons: addOns,
          estimated_amount: estimatedAmount,
          terms_accepted: true,
        },
      }),
    });
    const booking = Array.isArray(bookingResult) ? bookingResult[0] : bookingResult;
    if (!booking) throw new Error("Booking request was not returned from storage.");
    try { await notifyNewRequest(booking); } catch (error) { console.error("Booking request notification failed", error); }
    if (booking.email_verified_at === null && booking.email_verification_token_hash === verificationHash) {
      try { await sendEmailVerification(booking, verificationToken); } catch (error) { console.error("Booking email verification delivery failed", error); }
    }
    return NextResponse.json({ reference: booking.reference, status: booking.status }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("rate_limit_exceeded")) return NextResponse.json({ message: "Too many requests. Please wait a minute before trying again." }, { status: 429 });
    console.error("Booking request could not be saved", error);
    return NextResponse.json({ message: "We could not save your request. Please try again later." }, { status: 503 });
  }
}