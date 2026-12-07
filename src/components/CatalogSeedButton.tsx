"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CatalogSeedButton() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function seed() {
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/admin/catalog/seed", { method: "POST" });
    const result = await response.json().catch(() => ({})) as { seededDestinations?: number; seededPackages?: number; message?: string };
    if (response.ok) {
      setMessage(`Catalog saved: ${result.seededDestinations} destinations, ${result.seededPackages} packages.`);
      router.refresh();
    } else setMessage(result.message ?? "Catalog seed failed.");
    setBusy(false);
  }
  return <div className="flex flex-wrap items-center gap-3"><button disabled={busy} onClick={seed} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 disabled:opacity-60">{busy ? "Saving catalog…" : "Seed or update tour catalog"}</button>{message && <p role="status" className="text-sm text-slate-600">{message}</p>}</div>;
}