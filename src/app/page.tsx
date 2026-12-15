import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HowIWorkSection } from "@/components/sections/HowIWorkSection";
import { VenturesSection } from "@/components/sections/VenturesSection";
import { InsightsPreviewSection } from "@/components/sections/InsightsPreviewSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { getPublishedInsights, getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const latestInsights = getPublishedInsights();

  return (
    <>
      <HeroSection settings={settings} />
      <AboutSection settings={settings} />
      <ExpertiseSection settings={settings} />
      <HowIWorkSection settings={settings} />
      <VenturesSection settings={settings} featuredOnly />
      <InsightsPreviewSection settings={settings} articles={latestInsights} />
      <ClosingCtaSection settings={settings} />
    </>
  );
}
