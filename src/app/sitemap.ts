import type { MetadataRoute } from "next";
import { PORTFOLIO_COLLECTIONS } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://bekipictures.com";
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/films",
    "/contact",
  ];
  const collectionRoutes = PORTFOLIO_COLLECTIONS.map(
    (c) => `/portfolio/${c.slug}`
  );

  return [...staticRoutes, ...collectionRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency:
      route === "" || route.startsWith("/portfolio") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/portfolio") ? 0.85 : 0.8,
  }));
}
