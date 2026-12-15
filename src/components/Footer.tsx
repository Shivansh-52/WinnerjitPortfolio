"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PersonalLogoFull, WahoInnovationsLogo } from "./BrandLogos";
import { BRAND } from "@/data/portfolio";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-midnight-navy text-pure-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="inline-block rounded-2xl bg-pure-white px-4 py-2.5">
              <PersonalLogoFull showSubtitle={false} />
            </div>
            <p className="text-sm font-medium text-electric-blue">
              {BRAND.title}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {BRAND.mainTagline} Helping businesses and founders solve complex
              challenges through AI strategy, intelligent automation, and
              practical technology consulting.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/#home" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#expertise" className="hover:text-white transition-colors">
                  Expertise
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-white transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/ventures" className="hover:text-white transition-colors">
                  Ventures
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/spin-and-win" className="hover:text-white transition-colors">
                  Spin &amp; Win
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Primary Venture
            </h3>
            <Link
              href="/#ventures"
              className="block rounded-2xl border border-white/10 bg-white/5 p-4 space-y-2.5 hover:border-electric-blue/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <WahoInnovationsLogo className="w-9 h-9 shrink-0" />
                <div>
                  <div className="font-display font-bold text-white">
                    Waho Innovations
                  </div>
                  <div className="text-xs text-slate-300">
                    Where Innovation Meets Intelligent Growth.
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Technology consulting, business solutions, and product
                innovation—100+ business solutions built globally by our team.
              </p>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric-blue hover:text-white transition-colors"
            >
              Book a Strategic Consultation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <Link href="/admin/login" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
