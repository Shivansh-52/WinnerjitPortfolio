import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { BRAND } from "@/data/portfolio";
import { getPublishedInsightBySlug, getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  const title = article.seo_title || `${article.title} | Winnerjit Singh Rathor`;
  const description = article.seo_description || article.excerpt;

  return {
    title,
    description,
    alternates: { canonical: article.canonical_url || `/insights/${article.slug}` },
    robots: article.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: article.social_title || title,
      description: article.social_description || description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: article.social_title || title,
      description: article.social_description || description,
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getPublishedInsightBySlug(slug);
  if (!article) notFound();

  const settings = getSiteSettings();
  const baseUrl = settings.site_url || "https://winnerjit.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        author: {
          "@type": "Person",
          name: BRAND.name,
        },
        dateModified: article.updated_at,
        mainEntityOfPage: `${baseUrl}/insights/${article.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights",
            item: `${baseUrl}/insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${baseUrl}/insights/${article.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="py-16 sm:py-24 bg-pure-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue hover:text-midnight-navy transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Insights
        </Link>

        <div className="space-y-4 pb-8 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-royal-blue/10 px-3 py-1 font-semibold text-royal-blue">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-grey">
              <Clock className="w-3.5 h-3.5" />
              {article.read_time}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-grey leading-relaxed">
            {article.excerpt}
          </p>

          <div className="text-xs font-medium text-midnight-navy pt-2">
            By {BRAND.name} &middot; {BRAND.title}
          </div>
        </div>

        <div className="py-8 space-y-6 text-base sm:text-lg text-midnight-navy/90 leading-relaxed">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
          {article.source_url && (
            <div className="pt-4 border-t border-slate-100 text-sm text-slate-grey">
              Curated from{" "}
              <a
                href={article.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-royal-blue hover:underline"
              >
                {article.source_name || article.source_url} &rarr;
              </a>
            </div>
          )}
        </div>

        <div className="mt-8 rounded-2xl bg-ice-white border border-royal-blue/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              {BRAND.secondaryTagline}
            </h2>
            <p className="text-sm text-slate-grey mt-1">
              Have a business or AI challenge you&apos;d like to discuss?
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-3 text-sm font-semibold text-pure-white hover:bg-royal-blue/90 transition-colors shrink-0"
          >
            Book a Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
