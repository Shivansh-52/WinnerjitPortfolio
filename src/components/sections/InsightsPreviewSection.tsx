"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Pencil } from "lucide-react";
import { INSIGHT_ARTICLES } from "@/data/portfolio";
import type { InsightRecord } from "@/lib/cms";
import { AdminQuickEdit } from "@/components/admin/AdminQuickEdit";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const INSIGHT_IMAGES: Record<string, string> = {
  "ai-adoption-is-not-a-business-strategy": "/images/insights/ai-strategy.jpg",
  "when-autonomous-ai-agents-make-sense": "/images/insights/autonomous-agents.jpg",
  "what-founders-shouldnt-build-first": "/images/insights/startup-advisory.jpg",
};

function getCategoryFallbackImage(category: string): string {
  const lower = category.toLowerCase();
  if (lower.includes("ai")) return "/images/insights/ai-strategy.jpg";
  if (lower.includes("security") || lower.includes("drupal") || lower.includes("automation")) {
    return "/images/insights/autonomous-agents.jpg";
  }
  return "/images/insights/startup-advisory.jpg";
}

export function InsightsPreviewSection({
  settings = {},
  editable = false,
  articles,
}: {
  settings?: Record<string, string>;
  editable?: boolean;
  articles?: InsightRecord[];
}) {
  const items =
    articles && articles.length > 0
      ? articles.slice(0, 3).map((a) => ({
          slug: a.slug,
          category: a.category,
          title: a.title,
          excerpt: a.excerpt,
          publishedLabel: a.published_label || a.source_name || a.category,
          readTime: a.read_time || "4 min read",
          featuredImage: a.featured_image,
        }))
      : INSIGHT_ARTICLES.slice(0, 3).map((a) => ({
          ...a,
          featuredImage: "",
        }));

  const subtitle =
    settings.insights_subtitle ||
    "Thoughts on AI, business transformation, startup strategy, product innovation, and intelligent automation.";

  return (
    <section id="insights" className="py-20 sm:py-24 bg-pure-white">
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
              Latest Insights
            </span>
            <span className="h-[2px] w-8 bg-[#4169E1] rounded-full" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
            Ideas, Learnings &amp;{" "}
            <span className="relative inline-block text-[#4169E1]">
              Perspectives
              <span className="absolute left-0 right-0 -bottom-1 h-1 rounded-full bg-[#F97316]/85" />
            </span>
          </h2>
          <p className="text-base text-slate-grey">{subtitle}</p>
          {editable && (
            <div className="pt-1 flex flex-wrap justify-center gap-2">
              <AdminQuickEdit
                title="Insights Subtitle"
                fields={[
                  {
                    key: "insights_subtitle",
                    label: "Section Subtitle",
                    type: "textarea",
                    value: subtitle,
                  },
                ]}
              />
              <Link
                href="/admin/insights"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0052FF] text-pure-white px-3 py-1.5 text-xs font-semibold shadow-sm hover:bg-[#1D4ED8]"
              >
                <Pencil className="w-3.5 h-3.5" />
                Manage Insights Articles
              </Link>
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((article, idx) => {
            const coverImg =
              article.featuredImage ||
              INSIGHT_IMAGES[article.slug] ||
              getCategoryFallbackImage(article.category);
            return (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: SMOOTH_EASE,
                }}
              >
                <Link
                  href={`/insights/${article.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl bg-pure-white border border-slate-200/80 shadow-soft hover:shadow-card-hover transition-all duration-300 overflow-hidden hover:-translate-y-1.5"
                >
                  <div>
                    <div className="relative h-44 bg-midnight-navy overflow-hidden">
                      <img
                        src={coverImg}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight-navy/40 via-transparent to-transparent" />
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-[#0052FF] px-3.5 py-1 text-xs font-semibold text-pure-white shadow-sm">
                        {article.category}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <h3 className="font-display text-lg font-bold text-midnight-navy group-hover:text-[#4169E1] transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-slate-grey leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-grey">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-midnight-navy/80">
                        {article.publishedLabel}
                      </span>
                      <span>&middot;</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {article.readTime}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#4169E1] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-display text-sm font-bold text-[#4169E1] border-b-2 border-[#4169E1]/40 hover:border-[#4169E1] pb-1 transition-colors"
          >
            View All Insights
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
