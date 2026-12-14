import React from "react";
import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import type { ProjectRecord } from "@/lib/cms";

export function ProjectsShowcaseSection({
  projects,
}: {
  projects: ProjectRecord[];
}) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section id="projects" className="py-20 sm:py-24 bg-ice-white/70">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-royal-blue rounded-full" />
            <span className="text-xs font-bold tracking-[0.24em] text-royal-blue uppercase">
              Portfolio Projects
            </span>
            <span className="h-[2px] w-8 bg-royal-blue rounded-full" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
            Selected <span className="text-royal-blue">Solutions &amp; Work</span>
          </h2>
          <p className="text-base text-slate-grey">
            Published solutions across AI strategy, enterprise platforms, and
            intelligent automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group flex flex-col justify-between rounded-2xl bg-pure-white border border-slate-200/80 shadow-soft hover:shadow-card-hover transition-all overflow-hidden hover:-translate-y-1"
            >
              <div>
                <div className="h-44 bg-gradient-to-br from-midnight-navy to-royal-blue relative overflow-hidden">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.image_alt || project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/30">
                      <FolderKanban className="w-12 h-12" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-pure-white/95 px-3 py-1 text-xs font-semibold text-royal-blue shadow-sm">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 space-y-2.5">
                  <h3 className="font-display text-lg font-bold text-midnight-navy group-hover:text-royal-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-grey leading-relaxed line-clamp-3">
                    {project.short_description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-ice-white px-2 py-0.5 text-[11px] font-semibold text-royal-blue"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ArrowRight className="w-4 h-4 text-royal-blue group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
