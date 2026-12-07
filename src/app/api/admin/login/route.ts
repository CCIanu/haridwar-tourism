import { NextResponse } from "next/server";
import { adminSessionCookie, clientAddress, getAdminCookieHeader, hashClientAddress } from "@/lib/admin-auth";
import { isBookingStorageConfigured, supabaseRequest } from "@/lib/booking-store";

export async function POST(request: Request) {
  if (!isBookingStorageConfigured() || !process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 12 || !process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET.length < 32 || !process.env.ADMIN_EMAIL) {
    return NextResponse.json({ message: "Admin access is not configured." }, { status: 503 });
  }
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return NextResponse.json({ message: "Invalid request origin." }, { status: 403 });
  const addressHash = hashClientAddress(clientAddress(request));
  try {
    const allowed = await supabaseRequest<boolean>("rpc/check_admin_login_rate", { method: "POST", body: JSON.stringify({ client_hash: addressHash }) });
    if (!allowed) return NextResponse.json({ message: "Too many attempts. Try again later." }, { status: 429 });
  } catch {
    return NextResponse.json({ message: "Admin access is temporarily unavailable." }, { status: 503 });
  }
  const input = await request.json().catch(() => ({})) as { password?: unknown };
  const session = adminSessionCookie(typeof input.password === "string" ? input.password : "");
  if (!session) return NextResponse.json({ message: "Invalid password." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.headers.append("Set-Cookie", getAdminCookieHeader(session.value));
  return response;
}