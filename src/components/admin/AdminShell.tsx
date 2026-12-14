"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Compass,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Settings,
  X,
} from "lucide-react";
import { PersonalLogoMark } from "@/components/BrandLogos";

const ADMIN_NAV = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Visual Editor", href: "/admin/editor", icon: Pencil },
  { label: "Ventures", href: "/admin/ventures", icon: Compass },
  { label: "Experience", href: "/admin/experience", icon: Briefcase },
  { label: "Insights", href: "/admin/insights", icon: FileText },
  { label: "Content & SEO", href: "/admin/settings", icon: Settings },
];

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [verified, setVerified] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("/api/admin/me", { cache: "no-store" });
        if (!res.ok) {
          setVerified(false);
          window.location.replace("/admin/login");
        }
      } catch {
        setVerified(false);
        window.location.replace("/admin/login");
      }
    };

    // Re-validate session when restored via browser Back/Forward (bfcache)
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        checkSession();
      }
    };
    const onFocus = () => {
      checkSession();
    };

    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setVerified(false);
    window.location.replace("/admin/login");
  };

  const handleViewPublicSite = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setVerified(false);
    window.location.replace("/");
  };

  if (!verified) {
    return null;
  }

  return (
    <div className="min-h-screen bg-ice-white flex flex-col lg:flex-row">
      {/* Mobile Topbar */}
      <div className="lg:hidden flex items-center justify-between bg-midnight-navy text-pure-white px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-pure-white p-1">
            <PersonalLogoMark className="w-7 h-7" />
          </div>
          <span className="font-display font-bold text-sm">Admin CMS</span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen((p) => !p)}
          className="p-2 rounded-lg hover:bg-white/10"
          aria-label="Toggle admin menu"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "block" : "hidden"
        } lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-midnight-navy text-pure-white z-40`}
      >
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <div className="rounded-xl bg-pure-white p-1.5 shrink-0">
            <PersonalLogoMark className="w-8 h-8" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-white">
              Winnerjit CMS
            </div>
            <div className="text-[11px] text-electric-blue truncate max-w-[140px]">
              {userEmail}
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-royal-blue text-pure-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button
            type="button"
            onClick={handleViewPublicSite}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            View Public Portfolio
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 min-w-0">
        <div className="mx-auto max-w-6xl p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
