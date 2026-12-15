import type { Metadata } from "next";
import React from "react";
import { VenturesSection } from "@/components/sections/VenturesSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";
import { getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ventures & Innovation Ecosystem | Winnerjit Singh Rathor",
  description:
    "Explore Waho Innovations and exploratory AI initiatives including WahoSearch, WahoRex, WahoAura, and Waho Studio.",
  alternates: { canonical: "/ventures" },
};

export default function VenturesPage() {
  const settings = getSiteSettings();

  return (
    <div className="bg-pure-white min-h-screen">
      <VenturesSection settings={settings} />
      <ClosingCtaSection settings={settings} />
    </div>
  );
}
