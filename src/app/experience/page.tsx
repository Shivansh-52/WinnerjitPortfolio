import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExperienceEducationSection } from "@/components/sections/ExperienceEducationSection";
import { getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Experience & Education | Winnerjit Singh Rathor",
  description:
    "Over a decade of experience across University of Ottawa, Transport Canada, Algonquin College, Waho Innovations, and computing science credentials.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  const settings = getSiteSettings();

  return (
    <div className="bg-pure-white min-h-screen">
      <ExperienceEducationSection settings={settings} />
      <div className="pb-16 text-center">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0052FF] px-6 py-3.5 text-sm font-semibold text-pure-white shadow-soft hover:bg-[#1D4ED8] transition-colors"
        >
          Book a Strategic Consultation
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
