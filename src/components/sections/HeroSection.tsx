"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Cpu,
  GraduationCap,
  Layers,
  PlayCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { BRAND, CREDIBILITY_STATS } from "@/data/portfolio";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";

export function HeroSection({
  settings = {},
  editable = false,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
}) {
  const heroBadge = settings.hero_badge || BRAND.title;
  const heroIntro =
    settings.hero_intro ||
    "I help ambitious businesses rethink how they operate, embrace artificial intelligence and turn complex challenges into opportunities for growth.";
  const heroQuote = settings.hero_quote || BRAND.brandPhilosophy;
  const heroImage = settings.hero_image || "/images/winnerjit-hero-cutout.png";

  const heroStats = CREDIBILITY_STATS.slice(0, 3).map((s, idx) => ({
    ...s,
    value:
      idx === 0
        ? settings.stat_years_tech || s.value
        : idx === 1
        ? settings.stat_solutions_team || s.value
        : settings.stat_years_edu || s.value,
  }));

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F8FAFF] via-pure-white to-[#EEF4FF] pt-6 sm:pt-12 lg:pt-14 pb-0"
    >
      {/* Subtle Left Diagonal Contour Lines */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 w-[440px] h-auto opacity-50"
        aria-hidden="true"
      >
        <path
          d="M-40 160C120 110 240 40 360 -20"
          stroke="#4169E1"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <path
          d="M-40 210C140 155 280 75 420 -20"
          stroke="#4169E1"
          strokeOpacity="0.11"
          strokeWidth="1.2"
        />
        <path
          d="M-40 260C160 200 320 110 480 -20"
          stroke="#4169E1"
          strokeOpacity="0.08"
          strokeWidth="1.2"
        />
      </svg>

      {/* Right Sweeping Royal Blue Diagonal Wedge (matching target proportions) */}
      <div
        className="pointer-events-none hidden lg:block absolute top-0 right-0 bottom-0 w-[44%] overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 700 700"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="heroBlueShape" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="55%" stopColor="#0052FF" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          {/* Soft pale blue curve behind Winnerjit */}
          <path
            d="M250 0C160 190 120 420 165 700H700V0H250Z"
            fill="#DBEAFE"
            fillOpacity="0.4"
          />
          {/* Sleek royal blue diagonal slice on the far right */}
          <path
            d="M685 0C550 190 420 430 330 700H700V0H685Z"
            fill="url(#heroBlueShape)"
          />
        </svg>
      </div>

      {/* Bottom Sweeping Orange & White Ribbon */}
      <svg
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-10 sm:h-20 lg:h-28 z-30"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroRibbonOrange" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.18" />
            <stop offset="35%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>
        <path
          d="M380 150C680 112 1060 88 1440 0V38C1080 115 730 135 460 150H380Z"
          fill="url(#heroRibbonOrange)"
        />
        <path
          d="M540 150C860 124 1160 96 1440 34V150H540Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 space-y-5 pt-2 pb-4 sm:pb-10 lg:pb-24 self-center relative"
          >
            {editable && (
              <AdminQuickEdit
                title="Hero Content"
                className="mb-1"
                fields={[
                  { key: "hero_badge", label: "Top Badge", type: "text", value: heroBadge },
                  { key: "hero_intro", label: "Intro Paragraph", type: "textarea", value: heroIntro },
                  { key: "hero_quote", label: "Philosophy Quote", type: "text", value: heroQuote },
                  { key: "stat_years_tech", label: "Years in Technology", type: "text", value: heroStats[0].value },
                  { key: "stat_solutions_team", label: "Solutions by Team", type: "text", value: heroStats[1].value },
                  { key: "stat_years_edu", label: "Years in Higher Education", type: "text", value: heroStats[2].value },
                ]}
              />
            )}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F0FE] border border-[#4169E1]/15 px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#1D4ED8] uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
              {heroBadge}
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-[#0B132B] leading-[1.06]">
              I solve{" "}
              <span className="text-[#0052FF]">business problems.</span>{" "}
              Technology is how I do it.
            </h1>

            <p className="text-base sm:text-[17px] text-[#334155] leading-relaxed max-w-xl">
              {heroIntro}
            </p>

            {/* Brand Philosophy Quote with Orange Bar */}
            <div className="flex items-center gap-3.5 pl-3.5 border-l-4 border-[#F97316] py-0.5">
              <p className="font-display text-sm sm:text-base font-bold italic text-[#0B132B]">
                {heroQuote}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#0052FF] px-6 py-3.5 text-sm font-semibold text-pure-white shadow-soft hover:bg-[#1D4ED8] transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                Book a Strategic Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#expertise"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1D4ED8]/35 bg-pure-white px-6 py-3.5 text-sm font-semibold text-[#1D4ED8] hover:bg-ice-white transition-all hover:-translate-y-0.5"
              >
                <PlayCircle className="w-4 h-4" />
                Explore My Expertise
              </Link>
            </div>

            {/* Bottom Credibility Stats with Vertical Dividers */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-slate-200">
              {heroStats.map((stat, idx) => {
                const Icon =
                  idx === 0 ? Cpu : idx === 1 ? Layers : GraduationCap;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 + idx * 0.1 }}
                    className={`flex items-center gap-3 ${
                      idx === 0
                        ? "sm:pr-4"
                        : idx === 1
                        ? "sm:px-4"
                        : "sm:pl-4"
                    }`}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0052FF]/10 text-[#0052FF]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold text-[#0B132B] leading-none">
                        {stat.value}
                      </div>
                      <div className="text-[11px] font-medium text-[#475569] mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Cutout Portrait (Tall & Prominent) + Right-Side Floating Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 self-end relative flex flex-col items-center lg:items-start"
          >
            <div className="relative w-full max-w-[330px] sm:max-w-[460px] lg:max-w-[650px] lg:-ml-10 flex justify-center lg:justify-start items-end">
              {editable && (
                <AdminQuickEdit
                  title="Hero Portrait"
                  className="absolute top-6 left-6 z-40"
                  fields={[
                    { key: "hero_image", label: "Hero Portrait Image", type: "image", value: heroImage },
                  ]}
                />
              )}
              <img
                src={heroImage}
                alt="Winnerjit Singh Rathor — AI & Business Technology Strategist"
                className="relative z-10 w-full sm:w-[94%] lg:w-[98%] h-auto object-contain select-none block"
              />

              {/* Floating Card 1: AI Strategy (Right Top) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-3.5 absolute right-0 lg:-right-2 top-[14%] z-20 rounded-2xl bg-pure-white px-5 py-3.5 shadow-soft border border-slate-100 min-w-[195px]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0052FF]">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#0B132B]">
                    AI Strategy
                  </div>
                  <div className="h-[2.5px] w-8 bg-[#F97316] rounded-full mt-1" />
                </div>
              </motion.div>

              {/* Floating Card 2: Business Transformation (Left Side) */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="hidden sm:flex items-center gap-3.5 absolute -left-4 lg:-left-10 top-[44%] z-20 -rotate-1 rounded-2xl bg-pure-white px-5 py-3.5 shadow-soft border border-slate-100 min-w-[215px]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0052FF]">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#0B132B] leading-tight">
                    Business
                    <br />
                    Transformation
                  </div>
                  <div className="h-[2.5px] w-8 bg-[#F97316] rounded-full mt-1" />
                </div>
              </motion.div>

              {/* Floating Card 3: Product Innovation (Right Bottom) */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.1,
                }}
                className="hidden sm:flex items-center gap-3.5 absolute right-0 lg:-right-2 bottom-[22%] z-20 rotate-1 rounded-2xl bg-pure-white px-5 py-3.5 shadow-soft border border-slate-100 min-w-[200px]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#0052FF]">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#0B132B] leading-tight">
                    Product
                    <br />
                    Innovation
                  </div>
                  <div className="h-[2.5px] w-8 bg-[#F97316] rounded-full mt-1" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
