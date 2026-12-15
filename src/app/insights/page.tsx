import type { Metadata } from "next";
import React from "react";
import { getPublishedInsights, getSiteSettings } from "@/lib/cms";
import { syncAiAndTechNews } from "@/lib/newsSync";
import { InsightsCatalog } from "@/components/InsightsCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Perspectives | Winnerjit Singh Rathor",
  description:
    "Articles and curated AI, Drupal, WordPress, and Security perspectives by Winnerjit Singh Rathor.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const settings = getSiteSettings();
  const lastSync = settings.last_news_sync
    ? new Date(settings.last_news_sync).getTime()
    : 0;
  const oneDayMs = 1000 * 60 * 60 * 24;

  if (!lastSync || Date.now() - lastSync > oneDayMs) {
    await syncAiAndTechNews().catch(() => {});
  }

  const articles = getPublishedInsights();

  return (
    <div className="py-16 sm:py-24 bg-gradient-to-b from-ice-white/70 to-pure-white min-h-screen">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
            <span className="text-xs font-bold tracking-[0.24em] text-[#4169E1] uppercase">
              Insights
            </span>
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-midnight-navy">
            Ideas, Learnings &amp;{" "}
            <span className="text-[#4169E1]">Perspectives</span>
          </h1>
          <p className="text-base text-slate-grey">
            Original articles and curated updates across AI, Drupal, WordPress,
            security, business transformation, and product innovation.
          </p>
        </div>

        <InsightsCatalog articles={articles} />
      </div>
    </div>
  );
}
