"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Plus,
  Star,
  Trash2,
} from "lucide-react";
import type { ProjectRecord } from "@/lib/cms";

export function ProjectsManager({
  initialProjects,
}: {
  initialProjects: ProjectRecord[];
}) {
  const router = useRouter();
  const [projects, setProjects] = useState<ProjectRecord[]>(initialProjects);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const toggleStatus = async (project: ProjectRecord) => {
    setBusyId(project.id);
    const nextStatus = project.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? { ...p, status: nextStatus } : p))
      );
      setFeedback(
        `"${project.title}" is now ${nextStatus === "published" ? "Published" : "Draft"}.`
      );
      router.refresh();
    }
    setBusyId(null);
  };

  const toggleFeatured = async (project: ProjectRecord) => {
    setBusyId(project.id);
    const nextFeatured = !project.featured;
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ featured: nextFeatured }),
    });
    if (res.ok) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === project.id ? { ...p, featured: nextFeatured } : p
        )
      );
      router.refresh();
    }
    setBusyId(null);
  };

  const moveProject = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    const updated = [...projects];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    setProjects(updated);

    await fetch("/api/admin/projects/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: updated.map((p) => p.id) }),
    });
    setFeedback("Project display order saved.");
    router.refresh();
  };

  const handleDelete = async (id: number) => {
    setBusyId(id);
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setFeedback("Project deleted.");
      router.refresh();
    }
    setConfirmDeleteId(null);
    setBusyId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-midnight-navy">
            Projects Management
          </h1>
          <p className="text-sm text-slate-grey">
            Publish, edit, feature, or reorder projects displayed on your
            portfolio.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-pure-white hover:bg-royal-blue/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New Project
        </Link>
      </div>

      {feedback && (
        <div className="rounded-xl bg-royal-blue/10 border border-royal-blue/20 px-4 py-3 text-sm font-medium text-royal-blue">
          {feedback}
        </div>
      )}

      {projects.length === 0 ? (
        <div className="rounded-2xl bg-pure-white border border-slate-200 p-12 text-center space-y-4">
          <p className="text-base font-semibold text-midnight-navy">
            No projects yet
          </p>
          <p className="text-sm text-slate-grey max-w-md mx-auto">
            Create your first project to showcase your work. Published projects
            automatically appear on the live portfolio and in the XML sitemap.
          </p>
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-pure-white"
          >
            <Plus className="w-4 h-4" />
            Create First Project
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="rounded-2xl bg-pure-white border border-slate-200/80 p-4 sm:p-5 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="h-16 w-24 shrink-0 rounded-xl bg-ice-white border border-slate-200 overflow-hidden flex items-center justify-center text-xs text-slate-grey">
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.image_alt || project.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    "No Image"
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-base sm:text-lg font-bold text-midnight-navy">
                      {project.title}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        project.status === "published"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {project.status === "published" ? "Published" : "Draft"}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-royal-blue/10 text-royal-blue px-2.5 py-0.5 text-[11px] font-semibold">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-grey">
                    {project.category} &middot; /projects/{project.slug}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => moveProject(index, -1)}
                  disabled={index === 0}
                  title="Move up"
                  className="p-2 rounded-lg border border-slate-200 text-slate-grey hover:text-royal-blue disabled:opacity-40 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveProject(index, 1)}
                  disabled={index === projects.length - 1}
                  title="Move down"
                  className="p-2 rounded-lg border border-slate-200 text-slate-grey hover:text-royal-blue disabled:opacity-40 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleFeatured(project)}
                  disabled={busyId === project.id}
                  title="Toggle featured"
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    project.featured
                      ? "border-royal-blue/30 bg-royal-blue/10 text-royal-blue"
                      : "border-slate-200 text-slate-grey hover:text-royal-blue"
                  }`}
                >
                  <Star className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleStatus(project)}
                  disabled={busyId === project.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-midnight-navy hover:border-royal-blue/40 cursor-pointer"
                >
                  {project.status === "published" ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 text-emerald-600" />
                      Publish
                    </>
                  )}
                </button>
                {project.status === "published" && (
                  <Link
                    href={`/projects/${project.slug}`}
                    target="_blank"
                    className="p-2 rounded-lg border border-slate-200 text-slate-grey hover:text-royal-blue"
                    title="View live page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                )}
                <Link
                  href={`/admin/projects/edit/${project.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-ice-white px-3 py-1.5 text-xs font-semibold text-royal-blue hover:bg-royal-blue hover:text-white transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(project.id)}
                  className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  title="Delete project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-navy/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-pure-white p-6 shadow-xl space-y-4">
            <h3 className="font-display text-lg font-bold text-midnight-navy">
              Delete Project?
            </h3>
            <p className="text-sm text-slate-grey">
              This action permanently removes the project from the database. If
              you only want to hide it from visitors, use Unpublish instead.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-midnight-navy cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(confirmDeleteId)}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 cursor-pointer"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
