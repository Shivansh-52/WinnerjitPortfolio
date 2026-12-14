import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const settings = getSiteSettings();
  const baseUrl = (settings.site_url || "https://winnerjit.com").replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/admin/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
