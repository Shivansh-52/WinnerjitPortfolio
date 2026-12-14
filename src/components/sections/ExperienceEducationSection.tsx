"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Briefcase, GraduationCap, Pencil } from "lucide-react";
import {
  EDUCATION_ITEMS,
  EXPERIENCE_TIMELINE,
  WAYS_TO_WORK,
} from "@/data/portfolio";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";

export function ExperienceEducationSection({
  settings = {},
  editable = false,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
}) {
  const subtitle =
    settings.experience_subtitle ||
    "Over a decade across enterprise software, government web systems, higher education, and entrepreneurship.";
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-gradient-to-b from-ice-white/70 to-pure-white overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-14"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
            <span className="text-xs font-bold tracking-[0.24em] text-[#4169E1] uppercase">
              Credentials
            </span>
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
            Experience &amp;{" "}
            <span className="text-[#4169E1]">Education</span>
          </h2>
          <p className="text-base text-slate-grey">{subtitle}</p>
          {editable && (
            <div className="pt-1 flex flex-wrap justify-center gap-2">
              <AdminQuickEdit
                title="Experience Subtitle"
                fields={[
                  {
                    key: "experience_subtitle",
                    label: "Section Subtitle",
                    type: "textarea",
                    value: subtitle,
                  },
                ]}
              />
              <Link
                href="/admin/experience"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0052FF] text-pure-white px-3 py-1.5 text-xs font-semibold shadow-sm hover:bg-[#1D4ED8]"
              >
                <Pencil className="w-3.5 h-3.5" />
                Manage Experience Entries
              </Link>
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-[#4169E1]" />
              <h3 className="font-display text-xl font-bold text-midnight-navy">
                Professional Experience
              </h3>
            </div>

            <div className="relative pl-6 border-l-2 border-[#4169E1]/25 space-y-6">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <motion.div
                  key={`${item.organization}-${item.position}`}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="relative rounded-2xl bg-pure-white p-5 border border-slate-200/80 shadow-soft"
                >
                  <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full bg-[#4169E1] ring-4 ring-pure-white" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base sm:text-lg font-bold text-midnight-navy">
                      {item.position}
                    </h4>
                    <span className="rounded-full bg-ice-white px-3 py-1 text-xs font-semibold text-[#4169E1]">
                      {item.period}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#4169E1] mt-0.5">
                    {item.organization}
                    <span className="text-slate-grey font-normal">
                      {" "}
                      &middot; {item.sector}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-grey leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-[#4169E1]" />
                <h3 className="font-display text-xl font-bold text-midnight-navy">
                  Education &amp; Certifications
                </h3>
              </div>

              <div className="space-y-3.5">
                {EDUCATION_ITEMS.map((edu) => (
                  <div
                    key={edu.title}
                    className="rounded-2xl bg-pure-white p-4 border border-slate-200/80 shadow-soft flex items-start gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4169E1]/10 text-[#4169E1]">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#4169E1]">
                        {edu.type}
                        {edu.period ? ` · ${edu.period}` : ""}
                      </div>
                      <h4 className="font-display text-base font-bold text-midnight-navy">
                        {edu.title}
                      </h4>
                      <p className="text-sm text-slate-grey">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-ice-white border border-[#4169E1]/15 p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-midnight-navy">
                Ways to Work With Winnerjit
              </h3>
              <div className="flex flex-wrap gap-2">
                {WAYS_TO_WORK.map((way) => (
                  <span
                    key={way}
                    className="rounded-xl bg-pure-white border border-slate-200/80 px-3 py-1.5 text-xs font-semibold text-midnight-navy"
                  >
                    {way}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4169E1] hover:text-midnight-navy transition-colors"
                >
                  Bring me a problem. Let&apos;s find a solution.
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
