import { NextResponse } from "next/server";
import { clientAddress } from "@/lib/admin-auth";
import { sendEnquiryEmail } from "@/lib/enquiry-email";

// Per server instance only: slows down casual spam, not a distributed limit.
const recent = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < 60_000);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > 5;
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "").trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });

  let input: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > 12000) return NextResponse.json({ message: "Request is too large." }, { status: 413 });
    input = JSON.parse(rawBody) as Record<string, unknown>;
    if (!input || typeof input !== "object") throw new Error("Not an object");
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: people never see this field, bots fill it in.
  if (input.website) return NextResponse.json({ ok: true });

  const name = clean(input.name, 100);
  const phone = clean(input.phone, 32);
  const email = clean(input.email, 254);
  if (name.length < 2 || phone.replace(/\D/g, "").length < 8 || email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Enter your name, a valid phone number and, if given, a valid email." }, { status: 400 });
  }
  if (rateLimited(clientAddress(request))) return NextResponse.json({ message: "Too many requests. Please wait a minute before trying again." }, { status: 429 });

  const source = clean(input.source, 80) || "Website enquiry";
  const fields = Object.entries(input.fields && typeof input.fields === "object" ? input.fields : {})
    .slice(0, 20)
    .map(([label, value]): [string, string] => [clean(label, 60), clean(value, 2000)]);

  try {
    await sendEnquiryEmail(`${source} from ${name}`, [["Form", source], ["Name", name], ["Phone", phone], ["Email", email], ...fields], email || undefined);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Enquiry email failed", error);
    return NextResponse.json({ message: "We could not send your enquiry. Please call or WhatsApp us." }, { status: 503 });
  }
}
