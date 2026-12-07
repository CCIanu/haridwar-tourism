"use client";

import { useMemo, useState } from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import { vehicles } from "@/lib/data";

export function CabCalculator() {
  const [vehicleId, setVehicleId] = useState("innova");
  const [tripType, setTripType] = useState("Airport Transfer");
  const [passengers, setPassengers] = useState(4);
  const [estimatedKm, setEstimatedKm] = useState(40);

  const selectedVehicle = vehicles.find((vehicle) => vehicle.id === vehicleId) ?? vehicles[0];

  const estimatedFare = useMemo(() => {
    const kms = estimatedKm;
    const base = tripType === "Airport Transfer" ? selectedVehicle.airportRate : tripType === "Local 8Hr / 80Km" ? selectedVehicle.cityRate : tripType === "Local 12Hr / 120Km" ? selectedVehicle.dayPackageRate : tripType === "Outstation" ? selectedVehicle.outstationRate * Math.max(1, Math.ceil(kms / 30)) : selectedVehicle.cityRate + Math.max(0, kms - 20) * 12;
    return Math.round(base);
  }, [estimatedKm, selectedVehicle, tripType]);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b91c1c]">Fare Calculator</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">Cab Fare Estimate</h3>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="flex flex-col gap-2 text-sm text-slate-600">
          <span>Trip Type</span>
          <select value={tripType} onChange={(event) => setTripType(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]">
            <option>Airport Transfer</option>
            <option>Local 8Hr / 80Km</option>
            <option>Local 12Hr / 120Km</option>
            <option>Outstation</option>
            <option>Custom</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-600">
          <span>Vehicle</span>
          <select value={vehicleId} onChange={(event) => setVehicleId(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]">
            {vehicles.map((vehicle) => (
              <option key={vehicle.id} value={vehicle.id}>{vehicle.name}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-600">
          <span>Passengers</span>
          <input type="number" min={1} value={passengers} onChange={(event) => setPassengers(Number(event.target.value) || 1)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" />
        </label>

        <label className="flex flex-col gap-2 text-sm text-slate-600">
          <span>Estimated KM</span>
          <input type="number" min={1} value={estimatedKm} onChange={(event) => setEstimatedKm(Number(event.target.value) || 1)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-900 outline-none focus:border-[#b91c1c]" />
        </label>

        <button type="button" className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#b91c1c] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#991b1b]">
          Request This Cab
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-[#fef3c7] bg-[#fffaf0] p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-sm text-slate-600">Estimated fare</div>
            <div className="text-3xl font-bold text-slate-900">₹{estimatedFare.toLocaleString("en-IN")}</div>
          </div>
          <div className="text-sm text-slate-600">
            Vehicle: <span className="font-semibold text-slate-900">{selectedVehicle.name}</span>
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>Passenger capacity: {selectedVehicle.seating}</span>
          <span>Trip: {tripType}</span>
        </div>
        <div className="mt-4 flex items-start gap-2 text-sm text-slate-600">
          <AlertCircle className="mt-0.5 h-4 w-4 text-[#d97706]" />
          <span>Estimated fare. Final fare will be confirmed before booking.</span>
        </div>
      </div>
    </div>
  );
}
