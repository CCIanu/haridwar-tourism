"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { WaterPackageCard } from "@/components/WaterPackageCard";
import { waterDestinationNames } from "@/lib/water-destinations";
import type { ActivityType, Difficulty, ParticipantMode, PricingUnit, WaterDestination, WaterPackage } from "@/lib/water-package-types";

const activityLabels: Record<ActivityType, string> = {
  "boat-ride": "Boat",
  "river-rafting": "Rafting",
  kayaking: "Kayaking",
  "water-sports": "Water sports",
  camping: "Camping",
  "heritage-tour": "Heritage",
  combo: "Combo",
};

const modeLabels: Record<ParticipantMode, string> = {
  private: "Private",
  shared: "Shared",
  "multi-boat": "Multi-boat group",
  unconfirmed: "Not specified",
};

function getDifficulty(waterPackage: WaterPackage): Difficulty | undefined {
  return waterPackage.activityType === "river-rafting" ? waterPackage.rafting.difficulty : undefined;
}

export function WaterPackageExplorer({ packages, preview = false }: { packages: WaterPackage[]; preview?: boolean }) {
  const [query, setQuery] = useState("");
  const [destination, setDestination] = useState<WaterDestination | "ALL">("ALL");
  const [activity, setActivity] = useState<ActivityType | "ALL">("ALL");
  const [mode, setMode] = useState<ParticipantMode | "ALL">("ALL");
  const [difficulty, setDifficulty] = useState<Difficulty | "ALL">("ALL");
  const [familyFriendlyOnly, setFamilyFriendlyOnly] = useState(false);
  const [travelDate, setTravelDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [time, setTime] = useState("ALL");
  const [duration, setDuration] = useState("ALL");
  const [budget, setBudget] = useState("ALL");
  const [sort, setSort] = useState("RECOMMENDED");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const verifiedPriceUnits = new Set(packages
    .filter((item) => item.verified && item.priceVerified && item.priceFrom !== undefined && item.pricingUnit !== "unconfirmed")
    .map((item) => item.pricingUnit));
  const hasComparablePrices = verifiedPriceUnits.size === 1;
  const verifiedDifficulties = new Set(packages
    .filter((item) => item.verified && item.activityType === "river-rafting" && item.rafting.difficulty)
    .map((item) => getDifficulty(item)));
  const hasVerifiedFamilyServices = packages.some((item) => item.verified && item.familyFriendly === true);
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = packages.filter((item) => {
    const searchable = [item.title, item.shortDescription, item.description, item.destination, item.category, item.activityType, item.boardingPoint, item.meetingPoint, ...item.keywords].join(" ").toLowerCase();
    const amount = item.priceFrom;
    return (!normalizedQuery || searchable.includes(normalizedQuery))
      && (destination === "ALL" || item.destination === destination)
      && (activity === "ALL" || item.activityType === activity)
      && (mode === "ALL" || item.participantMode === mode)
      && (difficulty === "ALL" || item.verified && getDifficulty(item) === difficulty)
      && (!familyFriendlyOnly || item.verified && item.familyFriendly === true)
      && (time === "ALL" || item.bestTime.toLowerCase().includes(time.toLowerCase()))
      && (duration === "ALL" || (item.durationMinutes !== undefined && item.durationMinutes <= Number(duration)))
      && (budget === "ALL" || hasComparablePrices && item.verified && item.priceVerified && item.pricingUnit !== "unconfirmed" && amount !== undefined && amount <= Number(budget));
  });

  if (sort === "PRICE_LOW" && hasComparablePrices) filtered.sort((left, right) => (left.priceFrom ?? Infinity) - (right.priceFrom ?? Infinity));
  if (sort === "DURATION") filtered.sort((left, right) => (left.durationMinutes ?? Infinity) - (right.durationMinutes ?? Infinity));

  const visiblePackages = preview ? packages.slice(0, 6) : filtered;

  function clearFilters() {
    setQuery("");
    setDestination("ALL");
    setActivity("ALL");
    setMode("ALL");
    setDifficulty("ALL");
    setFamilyFriendlyOnly(false);
    setTravelDate("");
    setAdults(2);
    setChildren(0);
    setTime("ALL");
    setDuration("ALL");
    setBudget("ALL");
    setSort("RECOMMENDED");
  }

  const activityTypes = Array.from(new Set(packages.map((item) => item.activityType)));
  const suggestedTerms = Array.from(new Set([
    ...packages.map((item) => item.title),
    ...Object.values(waterDestinationNames),
    ...packages.map((item) => activityLabels[item.activityType]),
  ]));
  const filterPanelClass = filtersOpen
    ? "fixed inset-x-0 bottom-0 z-[60] max-h-[82vh] overflow-y-auto rounded-t-xl border border-slate-200 bg-white p-5 shadow-2xl md:static md:col-span-2 md:max-h-none md:rounded-none md:border-0 md:border-y md:shadow-none"
    : "hidden md:col-span-2 md:grid md:grid-cols-4 md:gap-4 md:border-y md:border-slate-200 md:py-5";

  return (
    <>
      {!preview && <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-800">Browse water experiences by destination and activity</p>
        <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800 md:hidden" onClick={() => setFiltersOpen(true)}>
          <SlidersHorizontal className="h-4 w-4" /> Filters
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <label className="text-sm font-medium text-slate-700 md:col-span-2">Search packages
          <input value={query} onChange={(event) => setQuery(event.target.value)} list="water-package-suggestions" placeholder="Search a destination or activity" className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 outline-none focus:border-[#9f3028] focus:ring-2 focus:ring-red-100" />
          <datalist id="water-package-suggestions">{suggestedTerms.map((term) => <option key={term} value={term} />)}</datalist>
        </label>
        <label className="text-sm font-medium text-slate-700">Destination
          <select value={destination} onChange={(event) => setDestination(event.target.value as WaterDestination | "ALL")} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="ALL">All destinations</option>
            {Object.entries(waterDestinationNames).map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">Activity
          <select value={activity} onChange={(event) => setActivity(event.target.value as ActivityType | "ALL")} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3">
            <option value="ALL">All activity types</option>
            {activityTypes.map((activityType) => <option key={activityType} value={activityType}>{activityLabels[activityType]}</option>)}
          </select>
        </label>

        <div className={filterPanelClass} role={filtersOpen ? "dialog" : undefined} aria-modal={filtersOpen || undefined} aria-label={filtersOpen ? "Package filters" : undefined}>
          {filtersOpen && <div className="mb-4 flex items-center justify-between md:hidden"><h2 className="text-lg font-semibold text-slate-900">Filters</h2><button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X className="h-5 w-5" /></button></div>}
          <label className="text-sm font-medium text-slate-700">Private or shared
            <select value={mode} onChange={(event) => setMode(event.target.value as ParticipantMode | "ALL")} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3"><option value="ALL">All request types</option>{Object.entries(modeLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
          </label>
          <label className="text-sm font-medium text-slate-700">Preferred time
            <select value={time} onChange={(event) => setTime(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3"><option value="ALL">Any listed time</option><option value="sunrise">Sunrise</option><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="sunset">Sunset</option><option value="evening">Evening</option></select>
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
          <label className="text-sm font-medium text-slate-700">Duration
            <select value={duration} onChange={(event) => setDuration(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3"><option value="ALL">Any duration</option><option value="60">Up to 1 hour</option><option value="120">Up to 2 hours</option><option value="240">Up to 4 hours</option></select>
          </label>
          <label className="text-sm font-medium text-slate-700">Verified price
            <select disabled={!hasComparablePrices} value={budget} onChange={(event) => setBudget(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 disabled:text-slate-500"><option value="ALL">{hasComparablePrices ? "Any comparable price" : "No verified prices yet"}</option>{hasComparablePrices && <><option value="800">Up to INR 800</option><option value="1500">Up to INR 1,500</option><option value="3000">Up to INR 3,000</option></>}</select>
          </label>
          <label className="text-sm font-medium text-slate-700">Rafting difficulty
            <select disabled={verifiedDifficulties.size === 0} value={difficulty} onChange={(event) => setDifficulty(event.target.value as Difficulty | "ALL")} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 disabled:text-slate-500"><option value="ALL">{verifiedDifficulties.size ? "Any verified difficulty" : "No verified rafting levels"}</option>{Array.from(verifiedDifficulties).map((level) => <option key={level} value={level}>{level}</option>)}</select>
          </label>
          {hasVerifiedFamilyServices && <label className="flex items-center gap-2 text-sm font-medium text-slate-700"><input type="checkbox" checked={familyFriendlyOnly} onChange={(event) => setFamilyFriendlyOnly(event.target.checked)} className="h-4 w-4 accent-[#9f3028]" />Family-friendly (verified)</label>}
          <label className="text-sm font-medium text-slate-700">Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="mt-1 h-11 w-full rounded-lg border border-slate-300 bg-white px-3"><option value="RECOMMENDED">Recommended order</option>{hasComparablePrices && <option value="PRICE_LOW">Lowest verified price</option>}<option value="DURATION">Duration</option></select>
          </label>
          {filtersOpen && <div className="mt-2 flex gap-2 md:hidden"><button type="button" onClick={() => { clearFilters(); setFiltersOpen(false); }} className="min-h-11 flex-1 rounded-lg border border-slate-300 px-4 text-sm font-semibold">Clear</button><button type="button" onClick={() => setFiltersOpen(false)} className="min-h-11 flex-1 rounded-lg bg-[#9f3028] px-4 text-sm font-semibold text-white">Show {filtered.length} packages</button></div>}
        </div>
      </div>
      {filtersOpen && <button type="button" className="fixed inset-0 z-50 bg-slate-950/40 md:hidden" aria-label="Close package filters" onClick={() => setFiltersOpen(false)} />}
      <div className="my-4 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-slate-600">{filtered.length} packages</p>
        <button type="button" onClick={clearFilters} className="hidden text-sm font-semibold text-[#9f3028] underline underline-offset-4 md:inline">Clear filters</button>
      </div>
      <p className="mb-6 border-l-2 border-amber-500 pl-3 text-sm leading-6 text-slate-600">Placeholder listings are enquiries, not confirmations. Operators, permits, safety requirements, prices, and availability must be verified before booking. Draft prices are hidden until verified.</p>
      </>}
      {visiblePackages.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{visiblePackages.map((item) => <WaterPackageCard key={`${item.destination}-${item.slug}`} waterPackage={item} selection={{ date: travelDate, adults, children }} />)}</div>
      ) : (
        <div className="border-y border-slate-200 py-14 text-center"><h2 className="text-xl font-semibold text-slate-900">No packages match those filters</h2><p className="mt-2 text-sm text-slate-600">Try another destination or activity. A placeholder does not imply local availability.</p><button type="button" onClick={clearFilters} className="mt-5 rounded-lg bg-[#9f3028] px-4 py-2.5 text-sm font-semibold text-white">Clear filters</button></div>
      )}
    </>
  );
}
