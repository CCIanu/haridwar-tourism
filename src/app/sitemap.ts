import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { blogPosts as legacyBlogPosts, guides, tourPackages } from "@/lib/data";
import { destinationCatalog, regionalTourPackages } from "@/lib/regional-data";
import { boatExperiences } from "@/lib/water-experiences";
import { blogCategories, blogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  if (!baseUrl) return [];

  const staticRoutes = [
    "/",
    "/tours",
    "/packages",
    "/cab-rental",
    "/tempo-traveller",
    "/boat-rides",
    "/ganga-aarti",
    "/tour-guides",
    "/destinations",
    "/travel-guide",
    "/blog",
    "/haridwar-kumbh-2027",
    "/about",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/cancellation-policy",
    "/refund-policy",
  ];

  const dynamicRoutes = [
    ...tourPackages.map((tour) => `/tours/${tour.slug}`),
    ...regionalTourPackages.map((tour) => `/packages/${tour.slug}`),
    ...destinationCatalog.map((destination) => `/destinations/${destination.slug}`),
    ...guides.map((guide) => `/tour-guides/${guide.slug}`),
    ...legacyBlogPosts.map((post) => `/travel-guide/${post.slug}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
    ...blogCategories.map((category) => `/blog/category/${category.slug}`),
    ...Array.from(new Set(boatExperiences.map((experience) => experience.destination))).map((destination) => `/boat-rides/${destination}`),
    ...boatExperiences.map((experience) => `/boat-rides/${experience.destination}/${experience.slug}`),
  ];

  const lastModifiedByRoute = Object.fromEntries(boatExperiences.flatMap((experience) => {
    const date = new Date(experience.lastUpdated);
    return [
      [`/boat-rides/${experience.destination}`, date],
      [`/boat-rides/${experience.destination}/${experience.slug}`, date],
    ];
  }));
  const routes = Array.from(new Set([...staticRoutes, ...dynamicRoutes]));

  return routes.map((route) => ({
    url: new URL(route, baseUrl).toString(),
    ...(lastModifiedByRoute[route] ? { lastModified: lastModifiedByRoute[route] } : {}),
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}