import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WaterDestinationCatalogue } from "@/components/WaterDestinationCatalogue";
import { createPageMetadata } from "@/lib/seo";
import { waterAdventurePackages } from "@/lib/water-adventures";
import { waterDestinationNames } from "@/lib/water-destinations";
import type { WaterDestination } from "@/lib/water-package-types";

function adventurePackagesFor(destination: string) {
  return waterAdventurePackages.filter((item) => item.destination === destination);
}

export function generateStaticParams() {
  return Array.from(new Set(waterAdventurePackages.map((item) => item.destination))).map((destination) => ({ destination }));
}

export async function generateMetadata({ params }: { params: Promise<{ destination: string }> }): Promise<Metadata> {
  const { destination } = await params;
  const packages = adventurePackagesFor(destination);
  if (!packages.length || !(destination in waterDestinationNames)) notFound();
  const typedDestination = destination as WaterDestination;
  const name = waterDestinationNames[typedDestination];
  return {
    ...createPageMetadata({
      title: `Water Adventures in ${name} | Service Enquiries`,
      description: `Browse water adventure and heritage activity enquiries for ${name}. Operators, permissions, safety, and current availability require confirmation.`,
      path: `/water-adventures/${destination}`,
      image: packages[0].image,
      keywords: [`${name} water activities`, `${name} water adventure enquiry`],
    }),
    robots: { index: packages.some((item) => item.verified), follow: true },
  };
}

export default async function WaterAdventureDestinationPage({ params }: { params: Promise<{ destination: string }> }) {
  const { destination } = await params;
  const packages = adventurePackagesFor(destination);
  if (!packages.length || !(destination in waterDestinationNames)) notFound();
  const typedDestination = destination as WaterDestination;
  const description = `${waterDestinationNames[typedDestination]} water adventure and heritage enquiries. Confirm the operator, activity permissions, eligibility, safety arrangements, and local conditions before travel.`;
  return <WaterDestinationCatalogue destination={typedDestination} root="/water-adventures" packages={packages} description={description} />;
}
