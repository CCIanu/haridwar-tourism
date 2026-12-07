import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "tour_admin_session";
const sessionDurationSeconds = 8 * 60 * 60;

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function constantTimeTextEqual(left: string, right: string) {
  const leftHash = createHmac("sha256", "comparison").update(left).digest();
  const rightHash = createHmac("sha256", "comparison").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function adminSessionCookie(password: string) {
  const email = process.env.ADMIN_EMAIL;
  const secret = process.env.ADMIN_SESSION_SECRET;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!email || !secret || secret.length < 32 || !configuredPassword || configuredPassword.length < 12 || !constantTimeTextEqual(password, configuredPassword)) return null;
  const payload = Buffer.from(JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + sessionDurationSeconds })).toString("base64url");
  return { value: `${payload}.${sign(payload, secret)}`, email };
}

export async function getAdminSession() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return null;
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return null;
  if (!constantTimeTextEqual(signature, sign(payload, secret))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { email: string; exp: number };
    if (session.exp <= Date.now() / 1000 || session.email !== process.env.ADMIN_EMAIL) return null;
    return session;
  } catch {
    return null;
  }
}

export function getAdminCookieHeader(value: string, maxAge = sessionDurationSeconds) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${cookieName}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export function hashClientAddress(address: string) {
  const salt = process.env.ADMIN_SESSION_SECRET ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? "local-development";
  return createHmac("sha256", salt).update(address).digest("hex");
}

export function clientAddress(request: Request) {
  return request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ?? "unknown";
}

export { cookieName };