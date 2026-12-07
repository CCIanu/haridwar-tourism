import type { WaterPackage } from "@/lib/water-package-types";
import { waterDestinationNames } from "@/lib/water-destinations";

export function createWaterExperienceStructuredData(experience: WaterPackage, pagePath: string, siteOrigin?: string) {
  const absoluteUrl = (path: string) => siteOrigin ? new URL(path, siteOrigin).toString() : undefined;
  const root = experience.activityType === "boat-ride" ? "/boat-rides" : experience.activityType === "river-rafting" ? "/river-rafting" : "/water-adventures";
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: root === "/boat-rides" ? "Boat Rides" : root === "/river-rafting" ? "River Rafting" : "Water Adventures", path: root },
    { name: waterDestinationNames[experience.destination], path: `${root}/${experience.destination}` },
    { name: experience.title, path: pagePath },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: experience.title,
        description: experience.description,
        serviceType: activityTypeLabel(experience.activityType),
        areaServed: { "@type": "City", name: waterDestinationNames[experience.destination] },
        url: absoluteUrl(pagePath),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      },
    ],
  };
}

function activityTypeLabel(activityType: WaterPackage["activityType"]) {
  return activityType.replaceAll("-", " ");
}
