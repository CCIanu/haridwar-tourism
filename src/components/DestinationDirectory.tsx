"use client";

import { useState } from "react";
import { DestinationCard } from "@/components/DestinationCard";
import type { RegionalDestination } from "@/lib/regional-data";
import { regionalTourPackages } from "@/lib/regional-data";

export function DestinationDirectory({ destinations, initialState = "All states" }: { destinations: RegionalDestination[]; initialState?: string }) {
  const [stateFilter, setStateFilter] = useState(initialState);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All interests");
  const states = [...new Set(destinations.map((destination) => destination.state))].sort();
  const categories = [...new Set(regionalTourPackages.map((tour) => tour.category))].sort();

  const visibleDestinations = destinations.filter((destination) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [destination.name, destination.state, destination.description, ...destination.attractions]
      .some((value) => value.toLowerCase().includes(query));
    const matchesState = stateFilter === "All states" || destination.state === stateFilter;
    const matchesCategory = category === "All interests" || regionalTourPackages.some((tour) =>
      tour.category === category && tour.destinations.some((name) => name.toLowerCase() === destination.name.toLowerCase()),
    );
    return matchesSearch && matchesState && matchesCategory;
  });

  const grouped = visibleDestinations.reduce<Record<string, RegionalDestination[]>>((groups, destination) => {
    (groups[destination.state] ??= []).push(destination);
    return groups;
  }, {});

  return (
    <>
      <div className="mb-10 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_220px_220px]">
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Search destinations
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="City, attraction or state" className="h-11 rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-[#b91c1c]" />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          State or region
          <select value={stateFilter} onChange={(event) => setStateFilter(event.target.value)} className="h-11 rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-[#b91c1c]">
            <option>All states</option>
            {states.map((state) => <option key={state}>{state}</option>)}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Tour interest
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-[#b91c1c]">
            <option>All interests</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {Object.entries(grouped).map(([state, stateDestinations]) => (
        <section key={state} className="mb-12" aria-labelledby={`state-${state.replaceAll(" ", "-")}`}>
          <div className="mb-5 flex items-end justify-between border-b border-slate-200 pb-3">
            <h2 id={`state-${state.replaceAll(" ", "-")}`} className="text-2xl font-bold text-slate-900">{state}</h2>
            <span className="text-sm text-slate-500">{stateDestinations.length} destinations</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {stateDestinations.map((destination) => <DestinationCard key={destination.id} destination={destination} />)}
          </div>
        </section>
      ))}
      {visibleDestinations.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 py-14 text-center text-slate-600">No destinations match those filters.</p>}
    </>
  );
}