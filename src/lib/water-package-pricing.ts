import type { WaterPackage } from "@/lib/water-package-types";

export interface WaterPackagePriceEstimate {
  currency: "INR";
  pricingUnit: Exclude<WaterPackage["pricingUnit"], "unconfirmed">;
  unitPrice: number;
  quantity: number;
  participantCount: number;
  subtotal: number;
  taxes: number;
  total: number;
}

export function estimateWaterPackagePrice(input: {
  waterPackage: WaterPackage;
  adults: number;
  children: number;
  quantity?: number;
}): WaterPackagePriceEstimate | undefined {
  const { waterPackage, adults, children } = input;
  const quantity = input.quantity ?? 1;
  if (!waterPackage.verified || !waterPackage.priceVerified || waterPackage.priceFrom === undefined || waterPackage.pricingUnit === "unconfirmed") return undefined;
  if (!Number.isInteger(adults) || adults < 1 || !Number.isInteger(children) || children < 0 || !Number.isInteger(quantity) || quantity < 1) return undefined;

  const participantCount = adults + children;
  const billableQuantity = waterPackage.pricingUnit === "per-person" ? participantCount : quantity;
  const subtotal = waterPackage.priceFrom * billableQuantity;
  return {
    currency: waterPackage.currency,
    pricingUnit: waterPackage.pricingUnit,
    unitPrice: waterPackage.priceFrom,
    quantity: billableQuantity,
    participantCount,
    subtotal,
    taxes: 0,
    total: subtotal,
  };
}
