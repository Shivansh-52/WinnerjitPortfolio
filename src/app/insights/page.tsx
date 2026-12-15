import type { Metadata } from "next";
import React from "react";
import { getPublishedInsights } from "@/lib/cms";
import { InsightsCatalog } from "@/components/InsightsCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & Perspectives | Winnerjit Singh Rathor",
  description:
    "Articles and perspectives on AI strategy, intelligent automation, business transformation, startup advisory, and product innovation.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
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
            Practical perspectives on AI strategy, business transformation,
            startup advisory, product innovation, and intelligent automation.
          </p>
        </div>

        <InsightsCatalog articles={articles} />
      </div>
    </div>
  );
}
