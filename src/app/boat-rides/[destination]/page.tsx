import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WaterDestinationCatalogue } from "@/components/WaterDestinationCatalogue";
import { createPageMetadata } from "@/lib/seo";
import { boatRides } from "@/lib/boat-rides";
import { getWaterDestination } from "@/lib/destinations";
import { waterDestinationNames } from "@/lib/water-destinations";

export function generateStaticParams() {
  return Array.from(new Set(boatRides.map((waterPackage) => waterPackage.destination))).map((destination) => ({ destination }));
}

export async function generateMetadata({ params }: { params: Promise<{ destination: string }> }): Promise<Metadata> {
  const { destination } = await params;
  const entry = getWaterDestination(destination);
  const packages = entry?.packages.filter((waterPackage) => waterPackage.activityType === "boat-ride") ?? [];
  if (!entry || packages.length === 0) notFound();
  const metadata = createPageMetadata({
    title: `Boat Rides in ${waterDestinationNames[entry.slug]} | Enquiries and Local Service Information`,
    description: entry.description,
    path: `/boat-rides/${destination}`,
    image: packages[0].image,
    keywords: [`boat rides ${waterDestinationNames[entry.slug]}`, `${waterDestinationNames[entry.slug]} boat booking`, `${waterDestinationNames[entry.slug]} river sightseeing`],
  });
  return { ...metadata, robots: { index: packages.some((waterPackage) => waterPackage.verified), follow: true } };
}

export default async function BoatDestinationPage({ params }: { params: Promise<{ destination: string }> }) {
  const { destination } = await params;
  const entry = getWaterDestination(destination);
  const packages = entry?.packages.filter((waterPackage) => waterPackage.activityType === "boat-ride") ?? [];
  if (!entry || packages.length === 0) notFound();
  return <WaterDestinationCatalogue destination={entry.slug} root="/boat-rides" packages={packages} description={entry.description} />;
}