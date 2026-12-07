import { NextResponse } from "next/server";
import { cookieName, getAdminCookieHeader } from "@/lib/admin-auth";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.headers.append("Set-Cookie", getAdminCookieHeader("", 0).replace(`${cookieName}=`, `${cookieName}=`));
  return response;
}