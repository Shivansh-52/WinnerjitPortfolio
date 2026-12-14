import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, Pencil } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings } from "@/lib/cms";
import { AdminShell } from "@/components/admin/AdminShell";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HowIWorkSection } from "@/components/sections/HowIWorkSection";
import { VenturesSection } from "@/components/sections/VenturesSection";
import { ExperienceEducationSection } from "@/components/sections/ExperienceEducationSection";
import { InsightsPreviewSection } from "@/components/sections/InsightsPreviewSection";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

export const dynamic = "force-dynamic";

export default async function AdminVisualEditorPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const settings = getSiteSettings();

  return (
    <AdminShell userEmail={session.email}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-pure-white border border-slate-200/80 p-5 shadow-soft">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal-blue">
              <Pencil className="w-3.5 h-3.5" />
              Visual Portfolio Editor
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-midnight-navy mt-1">
              Click any Edit (&#9998;) button on any section to update your live
              portfolio
            </h1>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-midnight-navy hover:bg-ice-white shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Exit to Public Site
          </Link>
        </div>

        {/* Full Live Portfolio Preview with Pencil Edit Buttons on Every Section */}
        <div className="rounded-3xl border border-slate-200/80 bg-pure-white overflow-hidden shadow-soft">
          <HeroSection settings={settings} editable />
          <AboutSection settings={settings} editable />
          <ExpertiseSection settings={settings} editable />
          <HowIWorkSection settings={settings} editable />
          <VenturesSection settings={settings} editable />
          <ExperienceEducationSection settings={settings} editable />
          <InsightsPreviewSection settings={settings} editable />
          <ClosingCtaSection settings={settings} editable />
        </div>
      </div>
    </AdminShell>
  );
}
