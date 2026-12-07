"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function VerifyBookingEmail({ token }: { token: string }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function verify() {
    setBusy(true);
    const response = await fetch(`/api/bookings/verify/${encodeURIComponent(token)}`, { method: "POST" });
    const result = await response.json().catch(() => ({})) as { reference?: string; message?: string };
    if (response.ok && result.reference) router.push(`/booking/${encodeURIComponent(result.reference)}?verified=1`);
    else {
      setMessage(result.message ?? "This verification link is invalid or expired.");
      setBusy(false);
    }
  }
  return <div className="mt-8"><button disabled={busy} onClick={verify} className="rounded-lg bg-[#b91c1c] px-5 py-3 font-semibold text-white disabled:opacity-60">{busy ? "Verifying…" : "Verify email address"}</button>{message && <p role="alert" className="mt-3 text-sm text-red-700">{message}</p>}</div>;
}