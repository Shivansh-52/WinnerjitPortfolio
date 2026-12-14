import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HowIWorkSection } from "@/components/sections/HowIWorkSection";
import { VenturesSection } from "@/components/sections/VenturesSection";
import { ExperienceEducationSection } from "@/components/sections/ExperienceEducationSection";
import { InsightsPreviewSection } from "@/components/sections/InsightsPreviewSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();

  return (
    <>
      <HeroSection settings={settings} />
      <AboutSection settings={settings} />
      <ExpertiseSection settings={settings} />
      <HowIWorkSection settings={settings} />
      <VenturesSection settings={settings} />
      <ExperienceEducationSection settings={settings} />
      <InsightsPreviewSection settings={settings} />
      <ClosingCtaSection settings={settings} />
    </>
  );
}
