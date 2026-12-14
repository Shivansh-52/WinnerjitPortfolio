"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import type { InsightRecord } from "@/lib/cms";

export function InsightsCatalog({ articles }: { articles: InsightRecord[] }) {
  const categories = [
    "All",
    ...Array.from(new Set(articles.map((a) => a.category))),
  ];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-royal-blue text-pure-white shadow-sm"
                : "bg-pure-white text-midnight-navy border border-slate-200 hover:border-royal-blue/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article, idx) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            className="group flex flex-col justify-between rounded-2xl bg-pure-white border border-slate-200/80 shadow-soft hover:shadow-card-hover transition-all overflow-hidden hover:-translate-y-1"
          >
            <div>
              <div
                className={`h-36 p-5 flex items-start justify-between ${
                  idx % 3 === 0
                    ? "bg-gradient-to-br from-midnight-navy to-royal-blue"
                    : idx % 3 === 1
                    ? "bg-gradient-to-br from-royal-blue to-electric-blue"
                    : "bg-gradient-to-br from-midnight-navy via-slate-800 to-royal-blue"
                }`}
              >
                <span className="rounded-full bg-pure-white/95 px-3 py-1 text-xs font-semibold text-royal-blue">
                  {article.category}
                </span>
                <BookOpen className="w-6 h-6 text-white/30" />
              </div>

              <div className="p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-midnight-navy group-hover:text-royal-blue transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="text-sm text-slate-grey leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-grey">
              <div className="flex items-center gap-3">
                <span className="font-medium text-midnight-navy/80">
                  {article.published_label}
                </span>
                <span>&middot;</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {article.read_time}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-royal-blue group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
