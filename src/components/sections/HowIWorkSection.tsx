"use client";

import React from "react";
import { motion } from "framer-motion";
import { HOW_I_WORK_STEPS } from "@/data/portfolio";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HowIWorkSection({
  settings = {},
  editable = false,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
}) {
  const subtitle =
    settings.how_subtitle ||
    "A five-step approach to solving business challenges with clarity, feasibility, and measurable impact.";
  return (
    <section id="how-i-work" className="py-20 sm:py-24 bg-ice-white">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-14"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
            <span className="text-xs font-bold tracking-[0.24em] text-[#4169E1] uppercase">
              Methodology
            </span>
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
            How I <span className="text-[#4169E1]">Work</span>
          </h2>
          <p className="text-base text-slate-grey">{subtitle}</p>
          {editable && (
            <div className="pt-1">
              <AdminQuickEdit
                title="How I Work Section"
                fields={[
                  {
                    key: "how_subtitle",
                    label: "Section Subtitle",
                    type: "textarea",
                    value: subtitle,
                  },
                ]}
              />
            </div>
          )}
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
          style={{ perspective: "1200px" }}
        >
          {HOW_I_WORK_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, rotateY: -90, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, rotateY: 0, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.16,
                ease: SMOOTH_EASE,
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="group relative rounded-2xl bg-pure-white p-6 border border-slate-200/80 shadow-soft hover:border-[#4169E1]/40 transition-all hover:-translate-y-1.5"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-3xl font-bold text-[#4169E1]/25 group-hover:text-[#4169E1] transition-colors">
                  {step.number}
                </span>
                <span className="h-1.5 w-6 rounded-full bg-[#F97316]/85" />
              </div>
              <h3 className="font-display text-lg font-bold text-midnight-navy mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-grey leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
