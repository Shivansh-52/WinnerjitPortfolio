"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Cpu,
  Search,
  Sparkles,
  Wand2,
} from "lucide-react";
import { WahoInnovationsLogo } from "../BrandLogos";
import { INITIATIVE_AREAS, VENTURES } from "@/data/portfolio";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";
import { Pencil } from "lucide-react";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const VENTURE_BANNERS: Record<string, string> = {
  wahosearch: "/images/ventures/wahosearch.jpg",
  wahorex: "/images/ventures/wahorex.jpg",
  wahoaura: "/images/ventures/wahoaura.jpg",
  "waho-studio": "/images/ventures/waho-studio.jpg",
};

function getVentureIcon(id: string) {
  switch (id) {
    case "wahosearch":
      return <Search className="w-6 h-6 text-[#0052FF]" />;
    case "wahorex":
      return <Cpu className="w-6 h-6 text-[#0052FF]" />;
    case "wahoaura":
      return <Sparkles className="w-6 h-6 text-[#6366F1]" />;
    case "waho-studio":
      return <Wand2 className="w-6 h-6 text-[#0F766E]" />;
    default:
      return <Compass className="w-6 h-6 text-[#0052FF]" />;
  }
}

export function VenturesSection({
  settings = {},
  editable = false,
  featuredOnly = false,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
  featuredOnly?: boolean;
}) {
  const primary = VENTURES.find((v) => v.isPrimary);
  const allInitiatives = VENTURES.filter((v) => !v.isPrimary);
  const initiatives = featuredOnly ? allInitiatives.slice(0, 2) : allInitiatives;
  const subtitle =
    settings.ventures_subtitle ||
    "Implementation, product development, and exploratory AI initiatives led through Waho Innovations.";

  return (
    <section id="ventures" className="py-20 sm:py-24 bg-pure-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-14"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
            <span className="text-xs font-bold tracking-[0.24em] text-[#4169E1] uppercase">
              Ventures
            </span>
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
            {featuredOnly ? "Featured " : "Ventures & Innovation "}
            <span className="text-[#4169E1]">
              {featuredOnly ? "Ventures" : "Ecosystem"}
            </span>
          </h2>
          <p className="text-base text-slate-grey">{subtitle}</p>
          {editable && (
            <div className="pt-1 flex flex-wrap justify-center gap-2">
              <AdminQuickEdit
                title="Ventures Subtitle"
                fields={[
                  {
                    key: "ventures_subtitle",
                    label: "Section Subtitle",
                    type: "textarea",
                    value: subtitle,
                  },
                ]}
              />
              <Link
                href="/admin/ventures"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0052FF] text-pure-white px-3 py-1.5 text-xs font-semibold shadow-sm hover:bg-[#1D4ED8]"
              >
                <Pencil className="w-3.5 h-3.5" />
                Manage Venture Cards
              </Link>
            </div>
          )}
        </motion.div>

        {/* Primary Venture Card: Waho Innovations (Remains Unchanged) */}
        {primary && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="mb-10 rounded-3xl bg-gradient-to-br from-midnight-navy via-midnight-navy to-[#4169E1]/90 text-pure-white p-8 sm:p-10 shadow-soft relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-electric-blue/20 blur-3xl" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <WahoInnovationsLogo className="w-11 h-11" />
                  <span className="rounded-full bg-[#4169E1]/30 border border-electric-blue/40 px-3.5 py-1 text-xs font-semibold text-electric-blue">
                    {primary.status}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {primary.name}
                </h3>
                {primary.tagline && (
                  <p className="font-display text-base sm:text-lg font-medium text-electric-blue">
                    &ldquo;{primary.tagline}&rdquo;
                  </p>
                )}
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {primary.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {primary.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-white/10 px-3 py-1 text-xs font-medium text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-5 w-full lg:w-auto text-left lg:text-right">
                  <div className="font-display text-3xl font-bold text-white">
                    100+
                  </div>
                  <div className="text-xs text-slate-200 mt-1">
                    Business Solutions Delivered
                    <br />
                    Globally by Our Team
                  </div>
                </div>
                <Link
                  href="/contact?topic=Product%20Innovation%20(Waho%20Innovations)"
                  className="inline-flex items-center gap-2 rounded-xl bg-pure-white px-5 py-3 text-sm font-semibold text-midnight-navy hover:bg-ice-white transition-colors"
                >
                  Collaborate with Waho Innovations
                  <ArrowUpRight className="w-4 h-4 text-[#4169E1]" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Initiative Cards Styled Like Reference Mockup */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            featuredOnly
              ? "sm:grid-cols-2"
              : "sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {initiatives.map((item, idx) => {
            const isExploring = item.status === "Exploring Initiative";
            const bannerImg = VENTURE_BANNERS[item.id];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: SMOOTH_EASE,
                }}
                className="group flex flex-col justify-between rounded-3xl bg-pure-white border border-slate-200/80 shadow-soft hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
              >
                <div>
                  {/* Dark Visual Banner Header with Curved White Wave Overlap */}
                  <div className="relative h-36 bg-midnight-navy overflow-hidden">
                    {bannerImg && (
                      <img
                        src={bannerImg}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <span
                      className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-sm ${
                        isExploring
                          ? "bg-amber-50/95 text-amber-800"
                          : "bg-pure-white/95 text-[#0052FF]"
                      }`}
                    >
                      {item.status}
                    </span>

                    {/* Curved white overlap at bottom of banner */}
                    <svg
                      viewBox="0 0 400 32"
                      preserveAspectRatio="none"
                      className="absolute bottom-0 inset-x-0 w-full h-5"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 16C120 34 280 28 400 6V32H0V16Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </div>

                  {/* Floating White Square Icon Badge */}
                  <div className="px-6">
                    <div className="-mt-8 relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-pure-white shadow-md border border-slate-100">
                      {getVentureIcon(item.id)}
                    </div>

                    <div className="mt-4 space-y-2">
                      <h3 className="font-display text-xl font-bold text-midnight-navy">
                        {item.name}
                      </h3>
                      <p className="text-sm text-slate-grey leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-5 flex items-end justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#EEF4FF] px-2.5 py-1 text-[11px] font-semibold text-[#0052FF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?topic=${encodeURIComponent(item.name)}`}
                    aria-label={`Inquire about ${item.name}`}
                    className="shrink-0 p-1.5 rounded-lg text-[#0052FF] hover:bg-[#EEF4FF] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {featuredOnly ? (
          <div className="mt-10 text-center">
            <Link
              href="/ventures"
              className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#4169E1] border-b-2 border-[#4169E1]/40 hover:border-[#4169E1] pb-1 transition-colors"
            >
              View All Ventures
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 rounded-2xl bg-ice-white/80 border border-slate-200/70 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="text-sm font-semibold text-midnight-navy">
              Additional Initiative Focus Areas:
            </div>
            <div className="flex flex-wrap gap-2">
              {INITIATIVE_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-pure-white border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-midnight-navy"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
