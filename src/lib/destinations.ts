import { boatRides } from "@/lib/boat-rides";
import { riverRaftingPackages } from "@/lib/river-rafting";
import { waterAdventurePackages } from "@/lib/water-adventures";
import type { WaterDestination, WaterPackage, WaterRegion } from "@/lib/water-package-types";

export interface WaterDestinationCatalogEntry {
  slug: WaterDestination;
  name: string;
  region: WaterRegion;
  description: string;
  packages: WaterPackage[];
}

function packagesFor(destination: WaterDestination): WaterPackage[] {
  return [...boatRides, ...riverRaftingPackages, ...waterAdventurePackages]
    .filter((waterPackage) => waterPackage.destination === destination);
}

export const waterDestinations: Record<WaterDestination, WaterDestinationCatalogEntry> = {
  varanasi: {
    slug: "varanasi",
    name: "Varanasi",
    region: "Uttar Pradesh",
    description: "Boat ride enquiries around Varanasi's ghats. Routes, boarding, operators, prices, and date availability require confirmation.",
    packages: packagesFor("varanasi"),
  },
  prayagraj: {
    slug: "prayagraj",
    name: "Prayagraj",
    region: "Uttar Pradesh",
    description: "Triveni Sangam and riverfront boat service enquiries. Local permissions, operators, and seasonal access require confirmation.",
    packages: packagesFor("prayagraj"),
  },
  ayodhya: {
    slug: "ayodhya",
    name: "Ayodhya",
    region: "Uttar Pradesh",
    description: "Saryu riverfront and ghat boat service enquiries. Routes and river access require confirmation with local operators.",
    packages: packagesFor("ayodhya"),
  },
  haridwar: {
    slug: "haridwar",
    name: "Haridwar",
    region: "Uttarakhand",
    description: "Ghat-side Aarti information and an on-request riverfront boat placeholder. No boat service is assumed on stretches without permission and an authorized operator.",
    packages: packagesFor("haridwar"),
  },
  rishikesh: {
    slug: "rishikesh",
    name: "Rishikesh",
    region: "Uttarakhand",
    description: "Rafting and water activity enquiries only. Operator authorization, route, season, participant eligibility, and safety details remain unverified.",
    packages: packagesFor("rishikesh"),
  },
  "uttarakhand-other": {
    slug: "uttarakhand-other",
    name: "Other Uttarakhand",
    region: "Uttarakhand",
    description: "Tehri Lake and Devprayag activity placeholders. No operator, activity permissions, or current availability is verified.",
    packages: packagesFor("uttarakhand-other"),
  },
  "madhya-pradesh": {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    region: "Madhya Pradesh",
    description: "Narmada and Bhopal lake boat ride placeholders. Confirm local operations, permissions, and current conditions before travel.",
    packages: packagesFor("madhya-pradesh"),
  },
  rajasthan: {
    slug: "rajasthan",
    name: "Rajasthan",
    region: "Rajasthan",
    description: "Lake boating placeholders for selected Rajasthan destinations. Venues, permissions, operators, and schedules need confirmation.",
    packages: packagesFor("rajasthan"),
  },
  odisha: {
    slug: "odisha",
    name: "Odisha",
    region: "Odisha",
    description: "Chilika, Bhitarkanika, and Puri-area boat enquiries subject to wildlife protections, park rules, designated routes, and authorized operators.",
    packages: packagesFor("odisha"),
  },
  "delhi-ncr": {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    region: "Delhi NCR",
    description: "A Delhi NCR lake boating placeholder. No venue, operator, or live availability has been selected or verified.",
    packages: packagesFor("delhi-ncr"),
  },
};

export const allWaterPackages: WaterPackage[] = Object.values(waterDestinations).flatMap((destination) => destination.packages);

export function getWaterDestination(slug: string) {
  return Object.prototype.hasOwnProperty.call(waterDestinations, slug)
    ? waterDestinations[slug as WaterDestination]
    : undefined;
}

export function getWaterPackage(destination: string, slug: string) {
  return getWaterDestination(destination)?.packages.find((waterPackage) => waterPackage.slug === slug);
}

export function getPackagesForDestination(destination: WaterDestination) {
  return waterDestinations[destination].packages.filter((waterPackage) => waterPackage.availabilityStatus !== "unavailable");
}
