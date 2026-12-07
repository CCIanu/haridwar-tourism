import { boatRides } from "@/lib/boat-rides";
import { allWaterPackages, getWaterPackage } from "@/lib/destinations";
import { riverRaftingPackages } from "@/lib/river-rafting";
import { waterAdventurePackages } from "@/lib/water-adventures";
import type { BoatRidePackage as BoatRideEntry, WaterPackage } from "@/lib/water-package-types";

export const boatExperiences = boatRides;
export const raftingExperiences = riverRaftingPackages;
export const waterActivities = waterAdventurePackages;
export const allWaterExperiences = allWaterPackages;

export function getPublicWaterPackages(): WaterPackage[] {
  return allWaterPackages.map((waterPackage) => waterPackage.verified && waterPackage.priceVerified
    ? waterPackage
    : { ...waterPackage, priceFrom: undefined });
}

export type AvailabilityStatus = import("@/lib/water-package-types").AvailabilityStatus;
export type ActivityType = import("@/lib/water-package-types").ActivityType;
export type BoatExperience = BoatRideEntry;
export type BoatRidePackage = BoatRideEntry;
export type BookingAdvance = import("@/lib/water-package-types").BookingAdvance;
export type Currency = "INR";
export type Difficulty = import("@/lib/water-package-types").Difficulty;
export type ExperienceMode = import("@/lib/water-package-types").ParticipantMode;
export type ISODate = `${number}-${number}-${number}`;
export type Money = { amount: number; currency: Currency };
export type OtherWaterActivity = import("@/lib/water-package-types").OtherWaterPackage;
export type ParticipantMode = import("@/lib/water-package-types").ParticipantMode;
export type PricingUnit = import("@/lib/water-package-types").PricingUnit;
export type RaftingExperience = import("@/lib/water-package-types").RaftingPackage;
export type WaterActivityCategory = import("@/lib/water-package-types").WaterPackageCategory;
export type WaterPackageCategory = import("@/lib/water-package-types").WaterPackageCategory;
export type WaterActivityType = ActivityType;
export type WaterDestination = import("@/lib/water-package-types").WaterDestination;
export type WaterExperienceBase = import("@/lib/water-package-types").WaterPackageBase;
export type WaterExperienceFaq = import("@/lib/water-package-types").WaterPackageFaq;
export type WaterRegion = import("@/lib/water-package-types").WaterRegion;

export function getPublicBoatExperiences(): BoatRideEntry[] {
  return boatRides.map((experience) => experience.verified && experience.priceVerified
    ? experience
    : { ...experience, priceFrom: undefined });
}

export function getBoatExperience(destination: string, slug: string) {
  return boatRides.find((experience) => experience.destination === destination && experience.slug === slug);
}

export function getBoatDestinationExperiences(destination: string) {
  return boatRides.filter((experience) => experience.destination === destination);
}

export function getWaterExperience(destination: string, slug: string): WaterPackage | undefined {
  return getWaterPackage(destination, slug);
}
