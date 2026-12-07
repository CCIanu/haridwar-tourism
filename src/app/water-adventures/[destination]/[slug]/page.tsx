import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WaterPackageDetail } from "@/components/WaterPackageDetail";
import { createPageMetadata } from "@/lib/seo";
import { getWaterPackage } from "@/lib/destinations";
import { waterAdventurePackages } from "@/lib/water-adventures";

interface RouteParams {
  destination: string;
  slug: string;
}

function getAdventurePackage(destination: string, slug: string) {
  const waterPackage = getWaterPackage(destination, slug);
  return waterPackage && waterPackage.activityType !== "boat-ride" && waterPackage.activityType !== "river-rafting"
    ? waterPackage
    : undefined;
}

export function generateStaticParams() {
  return waterAdventurePackages.map(({ destination, slug }) => ({ destination, slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { destination, slug } = await params;
  const waterPackage = getAdventurePackage(destination, slug);
  if (!waterPackage) notFound();
  return {
    ...createPageMetadata({
      title: waterPackage.seoTitle,
      description: waterPackage.metaDescription,
      path: `/water-adventures/${destination}/${slug}`,
      image: waterPackage.image,
      keywords: waterPackage.keywords,
    }),
    robots: { index: waterPackage.verified, follow: true },
  };
}

export default async function WaterAdventureDetailPage({ params }: { params: Promise<RouteParams> }) {
  const { destination, slug } = await params;
  const waterPackage = getAdventurePackage(destination, slug);
  if (!waterPackage) notFound();
  const relatedPackages = waterAdventurePackages.filter((item) => item.destination === destination && item.slug !== slug);
  return <WaterPackageDetail waterPackage={waterPackage} pagePath={`/water-adventures/${destination}/${slug}`} relatedPackages={relatedPackages} />;
}
