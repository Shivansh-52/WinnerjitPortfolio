import type { Metadata } from "next";
import React from "react";
import { SpinAndWinSection } from "@/components/sections/SpinAndWinSection";

export const metadata: Metadata = {
  title: "Spin & Win | Complimentary Strategy & Assessment Offers",
  description:
    "Spin the wheel to unlock a complimentary AI consultation, security assessment, accessibility report, SEO report, AI readiness assessment, or technology strategy discussion.",
  alternates: { canonical: "/spin-and-win" },
};

export default function SpinAndWinPage() {
  return (
    <div className="min-h-screen bg-ice-white">
      <SpinAndWinSection />
    </div>
  );
}
