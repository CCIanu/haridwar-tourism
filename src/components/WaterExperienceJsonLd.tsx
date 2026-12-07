import { siteConfig } from "@/lib/config";
import { createWaterExperienceStructuredData } from "@/lib/water-experience-schema";
import type { WaterPackage } from "@/lib/water-package-types";

export function WaterExperienceJsonLd({ experience, pageUrl }: { experience: WaterPackage; pageUrl: string }) {
  const schema = createWaterExperienceStructuredData(experience, pageUrl, siteConfig.siteUrl);

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}