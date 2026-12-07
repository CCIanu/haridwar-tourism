import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WaterDestinationCatalogue } from "@/components/WaterDestinationCatalogue";
import { createPageMetadata } from "@/lib/seo";
import { riverRaftingPackages } from "@/lib/river-rafting";
import { waterDestinationNames } from "@/lib/water-destinations";
import type { WaterDestination } from "@/lib/water-package-types";

export function generateStaticParams() {
  return Array.from(new Set(riverRaftingPackages.map((item) => item.destination))).map((destination) => ({ destination }));
}

export async function generateMetadata({ params }: { params: Promise<{ destination: string }> }): Promise<Metadata> {
  const { destination } = await params;
  const packages = riverRaftingPackages.filter((item) => item.destination === destination);
  if (!packages.length || !(destination in waterDestinationNames)) notFound();
  const name = waterDestinationNames[destination as WaterDestination];
  return {
    ...createPageMetadata({
      title: `River Rafting in ${name} | Operator-Confirmed Enquiries`,
      description: `Rafting package enquiries for ${name}. Exact route, operator authorization, season, participant eligibility, and safety details require confirmation.`,
      path: `/river-rafting/${destination}`,
      image: packages[0].image,
      keywords: [`${name} river rafting enquiry`, `${name} rafting requirements`, `${name} rafting operator`],
    }),
    robots: { index: packages.some((item) => item.verified), follow: true },
  };
}

export default async function RiverRaftingDestinationPage({ params }: { params: Promise<{ destination: string }> }) {
  const { destination } = await params;
  const packages = riverRaftingPackages.filter((item) => item.destination === destination);
  if (!packages.length || !(destination in waterDestinationNames)) notFound();
  const typedDestination = destination as WaterDestination;
  const description = `${waterDestinationNames[typedDestination]} rafting enquiries. Confirm the authorized operator, actual stretch, distance, season, age and weight limits, equipment, and current conditions before travel.`;

  return <WaterDestinationCatalogue destination={typedDestination} root="/river-rafting" packages={packages} description={description} />;
}
