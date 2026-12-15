import type { MetadataRoute } from "next";
import {
  getPublishedInsights,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/cms";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const settings = getSiteSettings();
  const baseUrl = (settings.site_url || "https://winnerjit.com").replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/experience`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/ventures`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/insights`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/spin-and-win`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getPublishedProjects()
    .filter((p) => !p.noindex)
    .map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: p.updated_at ? new Date(p.updated_at) : now,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  const insightRoutes: MetadataRoute.Sitemap = getPublishedInsights()
    .filter((i) => !i.noindex)
    .map((i) => ({
      url: `${baseUrl}/insights/${i.slug}`,
      lastModified: i.updated_at ? new Date(i.updated_at) : now,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [...staticRoutes, ...projectRoutes, ...insightRoutes];
}
