"use client";

import { useState } from "react";
import { BoatCard } from "@/components/BoatCard";
import type { BoatExperience, WaterPackageCategory } from "@/lib/data";
import { waterDestinationNames } from "@/lib/water-destinations";
import type { WaterDestination } from "@/lib/water-experiences";

const categoryLabels: Record<WaterPackageCategory, string> = {
  sunrise: "Sunrise",
  sunset: "Sunset",
  aarti: "Ganga Aarti",
  private: "Private",
  family: "Family",
  premium: "Premium",
  photography: "Photography",
  heritage: "Heritage",
  group: "Group",
  corporate: "Corporate",
  school: "School",
  combo: "Combo",
  sangam: "Sangam",
  saryu: "Saryu river",
  "rafting-short": "Short rafting",
  "rafting-long": "Long rafting",
  "rafting-family": "Family rafting enquiry",
  "rafting-group": "Group rafting",
  "rafting-camping": "Rafting with camping",
  "rafting-meals": "Rafting with meals",
  "rafting-accommodation": "Rafting with accommodation",
  kayaking: "Kayaking",
  "water-sports": "Water sports",
  other: "Other",
};

export function BoatExperienceExplorer({ experiences }: { experiences: BoatExperience[] }) {
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState<WaterDestination | "ALL">("ALL");
  const [mode, setMode] = useState("ALL");
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [category, setCategory] = useState("ALL");
  const [time, setTime] = useState("ALL");
  const [duration, setDuration] = useState("ALL");
  const [budget, setBudget] = useState("ALL");
  const [sort, setSort] = useState("LISTED");

  const verifiedPriceUnits = new Set(experiences.filter((experience) => experience.verified && experience.priceVerified && experience.priceFrom && experience.pricingUnit !== "unconfirmed").map((experience) => experience.pricingUnit));
  const hasComparablePrices = verifiedPriceUnits.size === 1;
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = experiences.filter((experience) => {
    const searchable = [experience.title, experience.activityType, categoryLabels[experience.category], experience.shortDescription, experience.destination, experience.boardingPoint, ...experience.keywords].join(" ").toLowerCase();
    const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);
    const matchesDestination = destination === "ALL" || experience.destination === destination;
    const matchesMode = mode === "ALL" || experience.participantMode === mode;
    const matchesCategory = category === "ALL" || experience.category === category;
    const matchesTime = time === "ALL" || experience.bestTime.toLowerCase().includes(time.toLowerCase());
    const matchesDuration = duration === "ALL" || (experience.durationMinutes ?? 0) <= Number(duration);
    const amount = experience.priceFrom;
    const matchesBudget = budget === "ALL" || hasComparablePrices && experience.verified && experience.priceVerified && experience.pricingUnit !== "unconfirmed" && amount !== undefined && amount <= Number(budget);
    return matchesQuery && matchesDestination && matchesMode && matchesCategory && matchesTime && matchesDuration && matchesBudget;
  });

  if (sort === "PRICE_LOW" && hasComparablePrices) filtered.sort((left, right) => (left.priceFrom ?? Infinity) - (right.priceFrom ?? Infinity));
  if (sort === "DURATION") filtered.sort((left, right) => (left.durationMinutes ?? Infinity) - (right.durationMinutes ?? Infinity));

  function clearFilters() {
    setQuery("");
    setDestination("ALL");
    setMode("ALL");
    setTravelDate("");
    setAdults(2);
    setChildren(0);
    setCategory("ALL");
    setTime("ALL");
    setDuration("ALL");
    setBudget("ALL");
    setSort("LISTED");
  }

  return (
    <>
      <div className="grid gap-4 border-y border-slate-200 py-5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-medium text-slate-700 sm:col-span-2">Search experiences
          <input value={query} onChange={(event) => setQuery(event.target.value)} list="boat-search-suggestions" placeholder="Try sunrise or Assi Ghat" className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 outline-none focus:border-[#9f3028] focus:ring-2 focus:ring-red-100" />
          <datalist id="boat-search-suggestions">{Array.from(new Set([...experiences.map((experience) => experience.title), ...Object.values(waterDestinationNames), ...experiences.map((experience) => categoryLabels[experience.category])])).map((suggestion) => <option key={suggestion} value={suggestion} />)}</datalist>
        </label>
        <label className="text-sm font-medium text-slate-700">Destination
          <select value={destination} onChange={(event) => setDestination(event.target.value as WaterDestination | "ALL")} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="ALL">All destinations</option>
            {Object.entries(waterDestinationNames).map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Ride type
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="ALL">All ride types</option>
            {Array.from(new Set(experiences.map((experience) => experience.category))).map((value) => <option key={value} value={value}>{categoryLabels[value]}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Private or shared
          <select value={mode} onChange={(event) => setMode(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="ALL">All request types</option><option value="private">Private</option><option value="shared">Shared</option><option value="multi-boat">Multi-boat</option><option value="unconfirmed">Not specified</option>
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Travel date
          <input type="date" min={new Date().toISOString().slice(0, 10)} value={travelDate} onChange={(event) => setTravelDate(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3" />
        </label>
        <label className="text-sm font-medium text-slate-700">Adults
          <input type="number" min="1" max={30 - children} value={adults} onChange={(event) => setAdults(Math.max(1, Math.min(30 - children, Number(event.target.value) || 1)))} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3" />
        </label>
        <label className="text-sm font-medium text-slate-700">Children
          <input type="number" min="0" max={30 - adults} value={children} onChange={(event) => setChildren(Math.max(0, Math.min(30 - adults, Number(event.target.value) || 0)))} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3" />
        </label>
        <label className="text-sm font-medium text-slate-700">Preferred time
          <select value={time} onChange={(event) => setTime(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="ALL">Any listed time</option><option value="sunrise">Sunrise</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="sunset">Sunset</option><option value="evening">Evening</option>
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Duration
          <select value={duration} onChange={(event) => setDuration(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="ALL">Any duration</option><option value="45">Up to 45 minutes</option><option value="60">Up to 60 minutes</option><option value="90">Up to 90 minutes</option>
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Verified price filter
          <select disabled={!hasComparablePrices} value={budget} onChange={(event) => setBudget(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 disabled:text-slate-500">
            {hasComparablePrices ? <><option value="ALL">Any verified amount</option><option value="800">Up to ₹800</option><option value="1100">Up to ₹1,100</option><option value="1500">Up to ₹1,500</option></> : <option value="ALL">No comparable verified prices</option>}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="LISTED">As listed</option>{hasComparablePrices && <option value="PRICE_LOW">Lowest verified amount</option>}<option value="DURATION">Shortest duration</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 py-4">
        <p aria-live="polite" className="text-sm text-slate-600">{filtered.length} {filtered.length === 1 ? "experience" : "experiences"}</p>
        <button type="button" onClick={clearFilters} className="text-sm font-semibold text-[#9f3028] underline underline-offset-4">Clear filters</button>
      </div>
      <p className="mb-6 border-l-2 border-amber-500 pl-3 text-sm leading-6 text-slate-600">Submitted draft prices remain hidden until their pricing unit and final amount are confirmed. Date and traveller details are included with an enquiry, not used as live availability checks.</p>

      {filtered.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((experience) => <BoatCard key={experience.id} boat={experience} bookingSelection={{ date: travelDate, adults, children }} />)}</div>
      ) : (
        <div className="border-y border-slate-200 py-14 text-center">
          <h2 className="text-xl font-semibold text-slate-900">No rides match these filters</h2>
          <p className="mt-2 text-sm text-slate-600">There are no currently listed Varanasi boat enquiries for this selection. Try another filter; services in other destinations are not assumed.</p>
          <button type="button" onClick={clearFilters} className="mt-5 rounded-lg bg-[#9f3028] px-4 py-2.5 text-sm font-semibold text-white">Clear filters</button>
        </div>
      )}
    </>
  );
}