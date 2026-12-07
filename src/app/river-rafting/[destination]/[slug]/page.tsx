import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WaterPackageDetail } from "@/components/WaterPackageDetail";
import { createPageMetadata } from "@/lib/seo";
import { getWaterPackage } from "@/lib/destinations";
import { riverRaftingPackages } from "@/lib/river-rafting";

interface RouteParams {
  destination: string;
  slug: string;
}

function getRaftingPackage(destination: string, slug: string) {
  const waterPackage = getWaterPackage(destination, slug);
  return waterPackage?.activityType === "river-rafting" ? waterPackage : undefined;
}

export function generateStaticParams() {
  return riverRaftingPackages.map(({ destination, slug }) => ({ destination, slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { destination, slug } = await params;
  const waterPackage = getRaftingPackage(destination, slug);
  if (!waterPackage) notFound();
  return {
    ...createPageMetadata({
      title: waterPackage.seoTitle,
      description: waterPackage.metaDescription,
      path: `/river-rafting/${destination}/${slug}`,
      image: waterPackage.image,
      keywords: waterPackage.keywords,
    }),
    robots: { index: waterPackage.verified, follow: true },
  };
}

export default async function RiverRaftingDetailPage({ params }: { params: Promise<RouteParams> }) {
  const { destination, slug } = await params;
  const waterPackage = getRaftingPackage(destination, slug);
  if (!waterPackage) notFound();
  const relatedPackages = riverRaftingPackages.filter((item) => item.destination === destination && item.slug !== slug);
  return <WaterPackageDetail waterPackage={waterPackage} pagePath={`/river-rafting/${destination}/${slug}`} relatedPackages={relatedPackages} />;
}
