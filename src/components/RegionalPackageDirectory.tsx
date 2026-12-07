"use client";

import { useState } from "react";
import { RegionalPackageCard } from "@/components/RegionalPackageCard";
import type { RegionalTourPackage } from "@/lib/regional-data";

export function RegionalPackageDirectory({ packages }: { packages: RegionalTourPackage[] }) {
  const [state, setState] = useState("All regions");
  const [destination, setDestination] = useState("All destinations");
  const [category, setCategory] = useState("All categories");
  const [duration, setDuration] = useState("Any duration");
  const [budget, setBudget] = useState("Any budget");
  const [search, setSearch] = useState("");
  const states = [...new Set(packages.map((item) => item.state))].sort();
  const destinations = [...new Set(packages.flatMap((item) => item.destinations))].sort();
  const categories = [...new Set(packages.map((item) => item.category))].sort();
  const hasConfiguredPrices = packages.some((item) => item.startingPrice !== undefined);
  const visible = packages.filter((item) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [item.title, item.summary, item.state, ...item.destinations].some((value) => value.toLowerCase().includes(query));
    const matchesState = state === "All regions" || item.state === state;
    const matchesDestination = destination === "All destinations" || item.destinations.includes(destination);
    const matchesCategory = category === "All categories" || item.category === category;
    const matchesDuration = duration === "Any duration" || duration === "1-2 days" && item.days <= 2 || duration === "3-5 days" && item.days >= 3 && item.days <= 5 || duration === "6+ days" && item.days >= 6;
    const matchesBudget = budget === "Any budget" || item.startingPrice !== undefined && (budget === "Under ₹10,000" ? item.startingPrice < 10000 : budget === "₹10,000-₹30,000" ? item.startingPrice >= 10000 && item.startingPrice <= 30000 : item.startingPrice > 30000);
    return matchesSearch && matchesState && matchesDestination && matchesCategory && matchesDuration && matchesBudget;
  });
  const selectClass = "h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800";

  return <>
    <div className={`mb-8 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 ${hasConfiguredPrices ? "lg:grid-cols-6" : "lg:grid-cols-5"}`}>
      <label className="grid gap-1 text-xs font-semibold uppercase text-slate-500">Search<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Package or place" className={selectClass} /></label>
      <label className="grid gap-1 text-xs font-semibold uppercase text-slate-500">Region<select className={selectClass} value={state} onChange={(event) => setState(event.target.value)}><option>All regions</option>{states.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="grid gap-1 text-xs font-semibold uppercase text-slate-500">Destination<select className={selectClass} value={destination} onChange={(event) => setDestination(event.target.value)}><option>All destinations</option>{destinations.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="grid gap-1 text-xs font-semibold uppercase text-slate-500">Category<select className={selectClass} value={category} onChange={(event) => setCategory(event.target.value)}><option>All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="grid gap-1 text-xs font-semibold uppercase text-slate-500">Duration<select className={selectClass} value={duration} onChange={(event) => setDuration(event.target.value)}><option>Any duration</option><option>1-2 days</option><option>3-5 days</option><option>6+ days</option></select></label>
      {hasConfiguredPrices && <label className="grid gap-1 text-xs font-semibold uppercase text-slate-500">Budget<select className={selectClass} value={budget} onChange={(event) => setBudget(event.target.value)}><option>Any budget</option><option>Under ₹10,000</option><option>₹10,000-₹30,000</option><option>Above ₹30,000</option></select></label>}
    </div>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{visible.map((item) => <RegionalPackageCard key={item.id} packageItem={item} />)}</div>
    {visible.length === 0 && <p className="rounded-lg border border-dashed border-slate-300 py-12 text-center text-slate-600">No packages match those filters.</p>}
  </>;
}