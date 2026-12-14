import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink, Github } from "lucide-react";
import { getPublishedProjectBySlug, getSiteSettings } from "@/lib/cms";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const title = project.seo_title || `${project.title} | Winnerjit Singh Rathor`;
  const description = project.seo_description || project.short_description;

  return {
    title,
    description,
    alternates: {
      canonical: project.canonical_url || `/projects/${project.slug}`,
    },
    robots: project.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: project.social_title || title,
      description: project.social_description || description,
      type: "article",
      images: project.thumbnail_url ? [{ url: project.thumbnail_url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.social_title || title,
      description: project.social_description || description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);

  if (!project) {
    // Check redirect table for changed slugs (Section 20.D)
    const db = getDb();
    const redirectRow = db
      .prepare("SELECT to_path FROM redirects WHERE from_path = ?")
      .get(`/projects/${slug}`) as { to_path: string } | undefined;
    if (redirectRow) {
      redirect(redirectRow.to_path);
    }
    notFound();
  }

  const settings = getSiteSettings();
  const baseUrl = settings.site_url || "https://winnerjit.com";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: project.title,
        description: project.short_description,
        url: `${baseUrl}/projects/${project.slug}`,
        author: {
          "@type": "Person",
          name: "Winnerjit Singh Rathor",
        },
        datePublished: project.completion_date || project.created_at,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${baseUrl}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${baseUrl}/projects/${project.slug}`,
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

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue hover:text-midnight-navy"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full bg-royal-blue/10 px-3 py-1 font-semibold text-royal-blue">
              {project.category}
            </span>
            <span className="rounded-full bg-ice-white px-3 py-1 font-semibold text-midnight-navy">
              {project.project_status}
            </span>
            {project.completion_date && (
              <span className="text-slate-grey">{project.completion_date}</span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold text-midnight-navy">
            {project.title}
          </h1>
          <p className="text-lg text-slate-grey leading-relaxed">
            {project.short_description}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-royal-blue/90"
              >
                <ExternalLink className="w-4 h-4" />
                Visit Live Project
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-midnight-navy hover:bg-ice-white"
              >
                <Github className="w-4 h-4" />
                View Repository
              </a>
            )}
          </div>
        </header>

        {project.thumbnail_url && (
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-soft">
            <img
              src={project.thumbnail_url}
              alt={project.image_alt || project.title}
              className="w-full max-h-[520px] object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-midnight-navy">
                Project Overview
              </h2>
              <div className="text-base text-midnight-navy/90 leading-relaxed whitespace-pre-line">
                {project.full_description}
              </div>
            </section>

            {project.challenges_solutions && (
              <section className="rounded-2xl bg-ice-white border border-royal-blue/10 p-6 space-y-2.5">
                <h2 className="font-display text-xl font-bold text-midnight-navy">
                  Challenges &amp; Solutions
                </h2>
                <p className="text-sm sm:text-base text-slate-grey leading-relaxed whitespace-pre-line">
                  {project.challenges_solutions}
                </p>
              </section>
            )}

            {project.gallery_images.length > 0 && (
              <section className="space-y-4">
                <h2 className="font-display text-xl font-bold text-midnight-navy">
                  Project Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.gallery_images.map((img, i) => (
                    <div
                      key={`${img}-${i}`}
                      className="overflow-hidden rounded-2xl border border-slate-200"
                    >
                      <img
                        src={img}
                        alt={`${project.title} screenshot ${i + 1}`}
                        loading="lazy"
                        className="w-full h-56 object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            {project.technologies.length > 0 && (
              <div className="rounded-2xl bg-ice-white p-6 border border-slate-200/70 space-y-3">
                <h2 className="font-display text-base font-bold text-midnight-navy">
                  Technologies &amp; Tools
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-pure-white border border-slate-200 px-3 py-1 text-xs font-semibold text-royal-blue"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.key_features.length > 0 && (
              <div className="rounded-2xl bg-pure-white p-6 border border-slate-200/80 shadow-soft space-y-3">
                <h2 className="font-display text-base font-bold text-midnight-navy">
                  Key Features
                </h2>
                <ul className="space-y-2.5">
                  {project.key_features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-midnight-navy"
                    >
                      <CheckCircle2 className="w-4 h-4 text-royal-blue shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
