import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WaterPackageDetail } from "@/components/WaterPackageDetail";
import { createPageMetadata } from "@/lib/seo";
import { boatExperiences, getBoatDestinationExperiences, getBoatExperience } from "@/lib/water-experiences";

type RouteParams = { destination: string; slug: string };

export function generateStaticParams() {
  return boatExperiences.map(({ destination, slug }) => ({ destination, slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { destination, slug } = await params;
  const experience = getBoatExperience(destination, slug);
  if (!experience) notFound();
  return {
    ...createPageMetadata({
    title: experience.seoTitle,
    description: experience.metaDescription,
    path: `/boat-rides/${destination}/${slug}`,
    image: experience.image,
    keywords: experience.keywords,
    }),
    robots: { index: experience.verified, follow: true },
  };
}

export default async function BoatExperiencePage({ params }: { params: Promise<RouteParams> }) {
  const { destination, slug } = await params;
  const experience = getBoatExperience(destination, slug);
  if (!experience) notFound();
  const pageUrl = `/boat-rides/${destination}/${slug}`;
  return <WaterPackageDetail waterPackage={experience} pagePath={pageUrl} relatedPackages={getBoatDestinationExperiences(destination).filter((item) => item.slug !== slug)} />;
}