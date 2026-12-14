"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { BRAND } from "@/data/portfolio";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ClosingCtaSection({
  settings = {},
  editable = false,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
}) {
  const headline = settings.cta_headline || BRAND.secondaryTagline;
  const subtitle =
    settings.cta_subtitle ||
    "You don't need a detailed specification or a fully developed roadmap. Let's start with a strategic conversation about your business challenge.";

  return (
    <section className="py-16 sm:py-24 bg-pure-white border-t border-slate-100">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="text-center max-w-2xl mx-auto space-y-5"
        >
          {editable && (
            <div className="flex justify-center">
              <AdminQuickEdit
                title="Closing CTA"
                fields={[
                  {
                    key: "cta_headline",
                    label: "CTA Headline",
                    type: "text",
                    value: headline,
                  },
                  {
                    key: "cta_subtitle",
                    label: "CTA Subtitle",
                    type: "textarea",
                    value: subtitle,
                  },
                ]}
              />
            </div>
          )}
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy leading-tight">
            &ldquo;{headline}&rdquo;
          </h2>
          <p className="text-sm sm:text-base text-slate-grey leading-relaxed">
            {subtitle}
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#0052FF] px-6 py-3.5 text-sm sm:text-base font-semibold text-pure-white hover:bg-[#1D4ED8] transition-all shadow-soft hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              Book a Strategic Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
