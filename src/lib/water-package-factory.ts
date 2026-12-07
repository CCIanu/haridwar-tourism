import type {
  ActivityType,
  BoatRidePackage,
  OtherWaterPackage,
  RaftingPackage,
  WaterPackageBase,
  WaterPackageCategory,
  WaterDestination,
  WaterRegion,
} from "@/lib/water-package-types";

export type WaterPackageInput = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: WaterPackageCategory;
  destination: WaterDestination;
  region: WaterRegion;
  duration: string;
  capacity: string;
  bestTime: string;
  image: string;
  altText: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
} & Partial<Omit<WaterPackageBase,
  | "activityType"
  | "id"
  | "slug"
  | "title"
  | "shortDescription"
  | "description"
  | "category"
  | "destination"
  | "region"
  | "duration"
  | "capacity"
  | "bestTime"
  | "image"
  | "altText"
  | "seoTitle"
  | "metaDescription"
  | "keywords"
>>;

function createBasePackage(input: WaterPackageInput, activityType: ActivityType): WaterPackageBase {
  return {
    activityType,
    ...input,
    currency: "INR",
    pricingUnit: input.pricingUnit ?? "unconfirmed",
    priceVerified: input.priceVerified ?? false,
    participantMode: input.participantMode ?? "unconfirmed",
    availableSeasons: input.availableSeasons ?? [],
    highlights: input.highlights ?? [],
    inclusions: input.inclusions ?? [],
    exclusions: input.exclusions ?? [],
    requirements: input.requirements ?? ["Confirm eligibility and trip details with the operator before booking."],
    safetyInformation: input.safetyInformation ?? ["Operator authorization, equipment, local permissions, and current conditions are not verified."],
    cancellationPolicy: input.cancellationPolicy ?? "Not provided. Confirm cancellation and refund terms with the operator before payment.",
    weatherPolicy: input.weatherPolicy ?? "Not provided. Confirm weather, water-level restrictions, and cancellation arrangements with the operator.",
    languages: input.languages ?? [],
    operatorVerified: input.operatorVerified ?? false,
    availabilityStatus: input.availabilityStatus ?? "on-request",
    bookingAdvance: input.bookingAdvance ?? { status: "unconfigured" },
    gallery: input.gallery ?? [],
    featured: input.featured ?? false,
    verified: input.verified ?? false,
    faq: input.faq ?? [],
    itinerary: input.itinerary ?? [],
    relatedPackages: input.relatedPackages ?? [],
    lastUpdated: input.lastUpdated ?? "2026-10-27",
  };
}

export function boatRide(input: WaterPackageInput): BoatRidePackage {
  return { ...createBasePackage(input, "boat-ride"), activityType: "boat-ride" };
}

export function raftingPackage(input: WaterPackageInput & { rafting?: Partial<RaftingPackage["rafting"]> }): RaftingPackage {
  return {
    ...createBasePackage(input, "river-rafting"),
    activityType: "river-rafting",
    rafting: { safetyEquipment: [], ...input.rafting },
  };
}

export function otherWaterPackage(input: WaterPackageInput & { activityType: OtherWaterPackage["activityType"] }): OtherWaterPackage {
  return { ...createBasePackage(input, input.activityType), activityType: input.activityType };
}
