import type { PricingUnit, WaterPackageBase } from "@/lib/water-package-types";

export function formatWaterPrice(experience: Pick<WaterPackageBase, "priceFrom" | "priceVerified" | "pricingUnit" | "verified">) {
  if (!experience.priceFrom || !experience.priceVerified || !experience.verified || experience.pricingUnit === "unconfirmed") return "Price to be confirmed at booking";

  const unitLabels: Record<Exclude<PricingUnit, "unconfirmed">, string> = {
    "per-person": "per person",
    "per-boat": "per boat",
    "per-group": "per group",
  };

  return `From INR ${experience.priceFrom.toLocaleString("en-IN")} ${unitLabels[experience.pricingUnit]}`;
}
