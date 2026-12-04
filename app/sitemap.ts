import type { MetadataRoute } from "next";
import { allServices } from "./services/catalog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yaseen-studio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedAt = new Date();
  const staticRoutes = ["", "/about", "/stories", "/films", "/services", "/ai-photo-studio", "/contact"];
  return [
    ...staticRoutes.map((route) => ({
      url: siteUrl + route,
      lastModified: updatedAt,
      changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1 : route === "/services" || route === "/stories" ? 0.8 : 0.6,
    })),
    ...allServices.map(({ slug }) => ({
      url: siteUrl + "/services/" + slug,
      lastModified: updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ];
}
