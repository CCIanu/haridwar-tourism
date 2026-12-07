import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export function createPageMetadata({
  title,
  description,
  path = "/",
  image,
  keywords,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  const canonical = siteConfig.siteUrl ? new URL(path, siteConfig.siteUrl).toString() : undefined;
  const imageUrl = image && siteConfig.siteUrl ? new URL(image, siteConfig.siteUrl).toString() : undefined;

  return {
    title,
    description,
    keywords,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.businessName,
      locale: "en_IN",
      type: "website",
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const defaultMetadata: Metadata = {
  metadataBase: siteConfig.siteUrl ? new URL(siteConfig.siteUrl) : undefined,
  title: {
    default: "Varanasi Tour Packages, Cabs, Boat Rides & Guides | Varanasi Spiritual & Tourism Services",
    template: "%s | Varanasi Spiritual & Tourism Services",
  },
  description:
    "Explore trusted Varanasi tour packages, spiritual experiences, local guides, Ganga Aarti rides, airport transfers and private cabs in Kashi.",
  keywords: [
    "Varanasi tour packages",
    "Kashi tour packages",
    "Varanasi sightseeing",
    "Varanasi cab booking",
    "Varanasi taxi service",
    "Varanasi boat ride",
    "Ganga Aarti tour",
    "Varanasi tour guide",
  ],
  openGraph: {
    title: "Varanasi Spiritual & Tourism Services",
    description:
      "Trusted local travel planning for Varanasi, Sarnath, Ayodhya and nearby spiritual destinations.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.businessName,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Varanasi Spiritual & Tourism Services",
    description:
      "Trusted local travel planning for Varanasi, Sarnath, Ayodhya and nearby spiritual destinations.",
  },
};
