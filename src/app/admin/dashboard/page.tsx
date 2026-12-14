import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Briefcase,
  Compass,
  FileText,
  Pencil,
  Plus,
  Settings,
} from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import {
  getAllExperiences,
  getAllInsights,
  getAllVentures,
  getRecentActivity,
} from "@/lib/cms";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const ventures = getAllVentures();
  const insights = getAllInsights();
  const experiences = getAllExperiences();
  const recentActivity = getRecentActivity(8);

  const stats = [
    {
      label: "Total Ventures",
      value: ventures.length,
      icon: Compass,
      color: "text-royal-blue bg-royal-blue/10",
    },
    {
      label: "Insights Articles",
      value: insights.length,
      icon: FileText,
      color: "text-emerald-700 bg-emerald-50",
    },
    {
      label: "Experience Entries",
      value: experiences.length,
      icon: Briefcase,
      color: "text-midnight-navy bg-ice-white",
    },
  ];

  return (
    <AdminShell userEmail={session.email}>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-midnight-navy">
              Welcome back, Winnerjit
            </h1>
            <p className="text-sm text-slate-grey mt-1">
              Edit Hero &amp; About images, copy, ventures, experience,
              insights, and SEO settings from the actions below.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/admin/editor"
              className="inline-flex items-center gap-2 rounded-xl border border-royal-blue/30 bg-pure-white px-4 py-2.5 text-sm font-semibold text-royal-blue hover:bg-ice-white transition-colors"
            >
              <Pencil className="w-4 h-4" />
              Visual Portfolio Editor
            </Link>
            <Link
              href="/admin/insights"
              className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-pure-white shadow-sm hover:bg-royal-blue/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Insights Article
            </Link>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl bg-pure-white border border-slate-200/80 p-5 shadow-soft flex items-center gap-4"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-midnight-navy">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-slate-grey">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions & Recent Updates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              Where to Edit Content
            </h2>
            <div className="grid grid-cols-1 gap-2.5">
              <Link
                href="/admin/editor"
                className="flex items-center justify-between rounded-xl border border-royal-blue/25 bg-ice-white/40 px-4 py-3 text-sm font-semibold text-midnight-navy hover:border-royal-blue/50 hover:bg-ice-white transition-colors"
              >
                <span>Open Visual Portfolio Editor</span>
                <Pencil className="w-4 h-4 text-royal-blue" />
              </Link>
              <Link
                href="/admin/ventures"
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-midnight-navy hover:border-royal-blue/40 hover:bg-ice-white/60 transition-colors"
              >
                <span>Edit Ventures &amp; Initiatives</span>
                <Compass className="w-4 h-4 text-royal-blue" />
              </Link>
              <Link
                href="/admin/experience"
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-midnight-navy hover:border-royal-blue/40 hover:bg-ice-white/60 transition-colors"
              >
                <span>Edit Experience Timeline</span>
                <Briefcase className="w-4 h-4 text-royal-blue" />
              </Link>
              <Link
                href="/admin/insights"
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-midnight-navy hover:border-royal-blue/40 hover:bg-ice-white/60 transition-colors"
              >
                <span>Publish &amp; Edit Insights Articles</span>
                <FileText className="w-4 h-4 text-royal-blue" />
              </Link>
              <Link
                href="/admin/settings"
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-midnight-navy hover:border-royal-blue/40 hover:bg-ice-white/60 transition-colors"
              >
                <span>Configure Analytics &amp; Verification</span>
                <Settings className="w-4 h-4 text-royal-blue" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              Recent Content Updates
            </h2>
            {recentActivity.length === 0 ? (
              <p className="text-sm text-slate-grey py-4">
                No recent updates recorded yet. Edit a venture or publish an
                article to see activity here.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentActivity.map((log) => (
                  <li
                    key={log.id}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <span className="font-semibold text-midnight-navy">
                        {log.action}:
                      </span>{" "}
                      <span className="text-slate-grey">{log.entity_title}</span>
                    </div>
                    <span className="text-xs text-slate-grey shrink-0">
                      {new Date(log.created_at).toLocaleDateString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
