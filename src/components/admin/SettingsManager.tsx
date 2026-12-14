"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";

export function SettingsManager({
  initialSettings,
}: {
  initialSettings: Record<string, string>;
}) {
  const router = useRouter();
  const [settings, setSettings] = useState<Record<string, string>>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const updateField = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      setSavedMsg("SEO & settings saved successfully.");
      router.refresh();
    }
    setSaving(false);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-midnight-navy">
            SEO, Analytics &amp; Contact Settings
          </h1>
          <p className="text-sm text-slate-grey">
            Configure Google Search Console, GA4, Bing Webmaster verification,
            and verified contact details. Use Visual Editor to edit page
            sections.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {savedMsg && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
          {savedMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
          <h2 className="font-display text-lg font-bold text-midnight-navy">
            Search Console &amp; Analytics
          </h2>
          <input
            type="url"
            value={settings.site_url || ""}
            onChange={(e) => updateField("site_url", e.target.value)}
            placeholder="https://winnerjit.com"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={settings.ga4_measurement_id || ""}
            onChange={(e) => updateField("ga4_measurement_id", e.target.value)}
            placeholder="GA4 Measurement ID (G-XXXXXXXXXX)"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={settings.gtm_id || ""}
            onChange={(e) => updateField("gtm_id", e.target.value)}
            placeholder="GTM ID (GTM-XXXXXXX)"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={settings.gsc_verification || ""}
            onChange={(e) => updateField("gsc_verification", e.target.value)}
            placeholder="Google Search Console Verification Token"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={settings.bing_verification || ""}
            onChange={(e) => updateField("bing_verification", e.target.value)}
            placeholder="Bing Webmaster Verification Token"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
          <h2 className="font-display text-lg font-bold text-midnight-navy">
            Verified Contact &amp; Social Links
          </h2>
          <p className="text-xs text-slate-grey">
            Leave blank until verified. Only non-empty verified details are
            displayed publicly.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="email"
              value={settings.contact_email || ""}
              onChange={(e) => updateField("contact_email", e.target.value)}
              placeholder="Verified Email"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              value={settings.contact_location || ""}
              onChange={(e) => updateField("contact_location", e.target.value)}
              placeholder="Verified Location"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <input
            type="url"
            value={settings.linkedin_url || ""}
            onChange={(e) => updateField("linkedin_url", e.target.value)}
            placeholder="LinkedIn Profile URL"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="url"
            value={settings.x_url || ""}
            onChange={(e) => updateField("x_url", e.target.value)}
            placeholder="X / Twitter Profile URL"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="url"
            value={settings.github_url || ""}
            onChange={(e) => updateField("github_url", e.target.value)}
            placeholder="GitHub Profile URL"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>
    </form>
  );
}
