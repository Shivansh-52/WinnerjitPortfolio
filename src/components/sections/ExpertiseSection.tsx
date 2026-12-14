"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Rocket,
} from "lucide-react";
import { EXPERTISE_PILLARS, ExpertisePillar } from "@/data/portfolio";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function PillarIcon({ name }: { name: ExpertisePillar["iconName"] }) {
  switch (name) {
    case "cpu":
      return <Cpu className="w-6 h-6" />;
    case "layers":
      return <Layers className="w-6 h-6" />;
    case "rocket":
      return <Rocket className="w-6 h-6" />;
    case "code":
      return <Code2 className="w-6 h-6" />;
    case "graduation":
      return <GraduationCap className="w-6 h-6" />;
  }
}

export function ExpertiseSection({
  settings = {},
  editable = false,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
}) {
  // All accordions start closed; user opens manually
  const [openId, setOpenId] = useState<string | null>(null);
  const subtitle =
    settings.expertise_subtitle ||
    "A blend of technology, strategy and execution to solve real-world problems and create long-term value.";

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="expertise"
      className="py-20 sm:py-24 bg-gradient-to-b from-pure-white via-ice-white/60 to-pure-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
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
              Expertise
            </span>
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
            Turning Ideas into Real{" "}
            <span className="text-[#4169E1]">Business Impact</span>
          </h2>
          <p className="text-base text-slate-grey">{subtitle}</p>
          {editable && (
            <div className="pt-1">
              <AdminQuickEdit
                title="Expertise Section"
                fields={[
                  {
                    key: "expertise_subtitle",
                    label: "Section Subtitle",
                    type: "textarea",
                    value: subtitle,
                  },
                ]}
              />
            </div>
          )}
        </motion.div>

        {/* Interactive Accordion Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {EXPERTISE_PILLARS.map((pillar, idx) => {
            const isOpen = openId === pillar.id;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.07,
                  ease: SMOOTH_EASE,
                }}
                className={`rounded-2xl bg-pure-white border transition-all duration-300 ${
                  isOpen
                    ? "border-[#4169E1]/40 shadow-card-hover"
                    : "border-slate-200/80 shadow-soft hover:border-[#4169E1]/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(pillar.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 flex items-start justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#4169E1] text-pure-white"
                          : "bg-[#4169E1]/10 text-[#4169E1]"
                      }`}
                    >
                      <PillarIcon name={pillar.iconName} />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-midnight-navy">
                        {pillar.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#4169E1]">
                        {pillar.positioning}
                      </p>
                      <p className="text-sm text-slate-grey leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>

                  {/* Properly rotating accordion chevron */}
                  <span
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      isOpen
                        ? "bg-[#4169E1]/10 text-[#4169E1]"
                        : "bg-ice-white text-slate-grey"
                    }`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-4">
                        <ul className="space-y-2.5">
                          {pillar.services.map((service) => (
                            <li
                              key={service}
                              className="flex items-start gap-2.5 text-sm text-midnight-navy"
                            >
                              <Check className="w-4 h-4 text-[#4169E1] shrink-0 mt-0.5" />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>

                        {pillar.note && (
                          <p className="text-xs italic text-slate-grey border-l-2 border-[#F97316] pl-3 py-0.5">
                            &ldquo;{pillar.note}&rdquo;
                          </p>
                        )}

                        <div className="pt-1">
                          <Link
                            href={`/contact?topic=${encodeURIComponent(pillar.title)}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4169E1] hover:text-midnight-navy transition-colors"
                          >
                            Discuss {pillar.title}
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
