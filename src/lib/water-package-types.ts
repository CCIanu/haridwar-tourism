export type WaterDestination =
  | "varanasi"
  | "prayagraj"
  | "ayodhya"
  | "haridwar"
  | "rishikesh"
  | "uttarakhand-other"
  | "madhya-pradesh"
  | "rajasthan"
  | "odisha"
  | "delhi-ncr";

export type WaterRegion =
  | "Uttar Pradesh"
  | "Uttarakhand"
  | "Madhya Pradesh"
  | "Rajasthan"
  | "Odisha"
  | "Delhi NCR";

export type ActivityType =
  | "boat-ride"
  | "river-rafting"
  | "kayaking"
  | "water-sports"
  | "camping"
  | "heritage-tour"
  | "combo";

export type PricingUnit = "per-boat" | "per-person" | "per-group" | "unconfirmed";
export type AvailabilityStatus = "available" | "seasonal" | "on-request" | "unavailable";
export type Difficulty = "beginner" | "intermediate" | "advanced";
export type ParticipantMode = "private" | "shared" | "multi-boat" | "unconfirmed";
export type WaterPackageCategory =
  | "sunrise"
  | "sunset"
  | "aarti"
  | "private"
  | "family"
  | "premium"
  | "photography"
  | "heritage"
  | "group"
  | "corporate"
  | "school"
  | "combo"
  | "sangam"
  | "saryu"
  | "rafting-short"
  | "rafting-long"
  | "rafting-family"
  | "rafting-group"
  | "rafting-camping"
  | "rafting-meals"
  | "rafting-accommodation"
  | "kayaking"
  | "water-sports"
  | "other";

export interface BookingAdvance {
  status: "unconfigured" | "not-required" | "fixed-amount" | "percentage";
  amount?: number;
  currency?: "INR";
  percentage?: number;
}

export interface WaterPackageFaq {
  question: string;
  answer: string;
}

export interface WaterPackageBase {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  activityType: ActivityType;
  category: WaterPackageCategory;
  destination: WaterDestination;
  region: WaterRegion;
  duration: string;
  durationMinutes?: number;
  priceFrom?: number;
  currency: "INR";
  pricingUnit: PricingUnit;
  priceVerified: boolean;
  capacity: string;
  minParticipants?: number;
  maxParticipants?: number;
  participantMode: ParticipantMode;
  familyFriendly?: boolean;
  boardingPoint?: string;
  meetingPoint?: string;
  bestTime: string;
  availableSeasons: string[];
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  requirements: string[];
  safetyInformation: string[];
  cancellationPolicy: string;
  weatherPolicy: string;
  languages: string[];
  operatorName?: string;
  operatorVerified: boolean;
  availabilityStatus: AvailabilityStatus;
  bookingAdvance: BookingAdvance;
  image: string;
  gallery: string[];
  altText: string;
  featured: boolean;
  verified: boolean;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  faq: WaterPackageFaq[];
  itinerary: string[];
  relatedPackages: string[];
  lastUpdated: string;
}

export interface BoatRidePackage extends WaterPackageBase {
  activityType: "boat-ride";
}

export interface RaftingPackage extends WaterPackageBase {
  activityType: "river-rafting";
  rafting: {
    stretch?: string;
    distanceKm?: number;
    difficulty?: Difficulty;
    minAge?: number;
    weightLimits?: string;
    safetyEquipment: string[];
  };
}

export interface OtherWaterPackage extends WaterPackageBase {
  activityType: Exclude<ActivityType, "boat-ride" | "river-rafting">;
}

export type WaterPackage = BoatRidePackage | RaftingPackage | OtherWaterPackage;
