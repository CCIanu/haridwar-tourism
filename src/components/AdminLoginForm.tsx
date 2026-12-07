"use client";

import { useState } from "react";

export function AdminLoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function login(formData: FormData) {
    setBusy(true);
    setError("");
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: formData.get("password") }) });
    if (response.ok) window.location.reload();
    else {
      const result = await response.json().catch(() => ({})) as { message?: string };
      setError(result.message ?? "Sign-in failed.");
      setBusy(false);
    }
  }

  return <form action={login} className="mt-6 space-y-4"><label className="block text-sm font-medium text-slate-700">Admin password<input required type="password" name="password" autoComplete="current-password" className="mt-1 h-11 w-full rounded-lg border border-slate-300 px-3 outline-none focus:border-[#b91c1c]" /></label>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}<button disabled={busy} className="w-full rounded-lg bg-[#b91c1c] px-4 py-3 font-semibold text-white disabled:opacity-60">{busy ? "Signing in…" : "Sign in"}</button></form>;
}