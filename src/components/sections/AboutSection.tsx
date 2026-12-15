"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Cpu, GraduationCap, Layers } from "lucide-react";
import { CREDIBILITY_STATS } from "@/data/portfolio";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AboutSection({
  settings = {},
  editable = false,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
}) {
  const aboutImage = settings.about_image || "/images/winnerjit-portrait.jpg";
  const headlinePrefix =
    settings.about_headline_prefix || "Curiosity started it.";
  const headlineHighlight =
    settings.about_headline_highlight || "Problem solving keeps it going.";
  const aboutBio =
    settings.about_bio ||
    "I'm Winnerjit Singh Rathor — an entrepreneur, technology professional, former professor and business technology strategist. Across enterprise systems, federal platforms, eight years teaching at Algonquin College and over 100 global solutions delivered through Waho Innovations, I've learned that understanding a problem is more valuable than knowing a hundred ways to solve it.";

  const stats = CREDIBILITY_STATS.map((s, idx) => ({
    ...s,
    value:
      idx === 0
        ? settings.stat_years_tech || s.value
        : idx === 1
        ? settings.stat_solutions_team || s.value
        : idx === 2
        ? settings.stat_years_edu || s.value
        : s.value,
  }));

  return (
    <section
      id="about"
      className="py-14 sm:py-20 lg:py-24 bg-pure-white overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Portrait Card Sliding Smoothly In From Left */}
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: SMOOTH_EASE }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[190px] sm:max-w-[215px] lg:max-w-[235px]">
              {editable && (
                <AdminQuickEdit
                  title="About Portrait"
                  className="absolute top-3 right-3 z-20"
                  fields={[
                    {
                      key: "about_image",
                      label: "About Portrait Image",
                      type: "image",
                      value: aboutImage,
                    },
                  ]}
                />
              )}
              <div className="absolute -inset-2.5 rounded-[2.25rem] border-b-4 border-l-4 border-[#4169E1] pointer-events-none" />
              <div className="relative overflow-hidden rounded-[2rem] bg-ice-white shadow-soft border border-slate-200/70">
                <img
                  src={aboutImage}
                  alt="Winnerjit Singh Rathor Portrait"
                  className="w-full h-auto object-contain block"
                />
                <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#4169E1] to-[#F97316]" />
              </div>
              <div className="absolute -bottom-2.5 right-6 h-4 w-4 rounded bg-[#F97316] shadow-sm" />
            </div>
          </motion.div>

          {/* Text Column Sliding Smoothly In From Right */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.08, ease: SMOOTH_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
                <span className="text-xs font-bold tracking-[0.22em] text-[#4169E1] uppercase">
                  About Me
                </span>
              </div>
              {editable && (
                <AdminQuickEdit
                  title="About Content"
                  fields={[
                    {
                      key: "about_headline_prefix",
                      label: "Headline Prefix",
                      type: "text",
                      value: headlinePrefix,
                    },
                    {
                      key: "about_headline_highlight",
                      label: "Headline Highlight",
                      type: "text",
                      value: headlineHighlight,
                    },
                    {
                      key: "about_bio",
                      label: "Biography",
                      type: "textarea",
                      value: aboutBio,
                    },
                  ]}
                />
              )}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy leading-tight">
              {headlinePrefix}{" "}
              <span className="text-[#4169E1]">{headlineHighlight}</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-grey leading-relaxed">
              {aboutBio}
            </p>

            {/* Credibility Statistics */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, idx) => {
                const Icon =
                  idx === 0
                    ? Cpu
                    : idx === 1
                    ? Layers
                    : idx === 2
                    ? GraduationCap
                    : Building2;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.2 + idx * 0.08,
                      ease: SMOOTH_EASE,
                    }}
                    className="space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-[#4169E1]">
                      <Icon className="w-5 h-5 shrink-0" />
                      <span className="font-display text-xl sm:text-2xl font-bold text-midnight-navy">
                        {stat.value}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-midnight-navy">
                      {stat.label}
                    </p>
                    <p className="text-[11px] text-slate-grey leading-snug">
                      {stat.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
