"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ImagePlus, Save, Send, Trash2, Upload } from "lucide-react";
import type { ProjectRecord } from "@/lib/cms";

interface ProjectFormProps {
  mode: "create" | "edit";
  initialProject?: ProjectRecord;
}

export function ProjectForm({ mode, initialProject }: ProjectFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialProject?.title || "");
  const [slug, setSlug] = useState(initialProject?.slug || "");
  const [category, setCategory] = useState(
    initialProject?.category || "AI Strategy & Automation"
  );
  const [thumbnailUrl, setThumbnailUrl] = useState(
    initialProject?.thumbnail_url || ""
  );
  const [galleryImages, setGalleryImages] = useState<string[]>(
    initialProject?.gallery_images || []
  );
  const [shortDescription, setShortDescription] = useState(
    initialProject?.short_description || ""
  );
  const [fullDescription, setFullDescription] = useState(
    initialProject?.full_description || ""
  );
  const [technologiesText, setTechnologiesText] = useState(
    (initialProject?.technologies || []).join(", ")
  );
  const [keyFeaturesText, setKeyFeaturesText] = useState(
    (initialProject?.key_features || []).join("\n")
  );
  const [challengesSolutions, setChallengesSolutions] = useState(
    initialProject?.challenges_solutions || ""
  );
  const [liveUrl, setLiveUrl] = useState(initialProject?.live_url || "");
  const [githubUrl, setGithubUrl] = useState(initialProject?.github_url || "");
  const [completionDate, setCompletionDate] = useState(
    initialProject?.completion_date || ""
  );
  const [projectStatus, setProjectStatus] = useState(
    initialProject?.project_status || "Completed"
  );
  const [featured, setFeatured] = useState(initialProject?.featured || false);

  // SEO & Social fields
  const [seoTitle, setSeoTitle] = useState(initialProject?.seo_title || "");
  const [seoDescription, setSeoDescription] = useState(
    initialProject?.seo_description || ""
  );
  const [canonicalUrl, setCanonicalUrl] = useState(
    initialProject?.canonical_url || ""
  );
  const [imageAlt, setImageAlt] = useState(initialProject?.image_alt || "");
  const [socialTitle, setSocialTitle] = useState(
    initialProject?.social_title || ""
  );
  const [socialDescription, setSocialDescription] = useState(
    initialProject?.social_description || ""
  );
  const [noindex, setNoindex] = useState(initialProject?.noindex || false);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleImageUpload = async (
    file: File,
    target: "thumbnail" | "gallery"
  ) => {
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");

      if (target === "thumbnail") {
        setThumbnailUrl(data.url);
      } else {
        setGalleryImages((prev) => [...prev, data.url]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const submitProject = async (publishStatus: "published" | "draft") => {
    setError(null);
    setSuccess(null);
    setSaving(true);

    const payload = {
      title,
      slug: slug.trim() || undefined,
      thumbnail_url: thumbnailUrl,
      gallery_images: galleryImages,
      short_description: shortDescription,
      full_description: fullDescription,
      category,
      technologies: technologiesText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      key_features: keyFeaturesText
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
      challenges_solutions: challengesSolutions,
      live_url: liveUrl,
      github_url: githubUrl,
      completion_date: completionDate,
      project_status: projectStatus,
      status: publishStatus,
      featured,
      seo_title: seoTitle,
      seo_description: seoDescription,
      canonical_url: canonicalUrl,
      image_alt: imageAlt,
      social_title: socialTitle,
      social_description: socialDescription,
      noindex,
    };

    try {
      const endpoint =
        mode === "create"
          ? "/api/admin/projects"
          : `/api/admin/projects/${initialProject?.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save project.");

      setSuccess(
        publishStatus === "published"
          ? "Project published and live on the portfolio!"
          : "Project saved as draft."
      );
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save project.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal-blue hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Projects
          </Link>
          <h1 className="font-display text-2xl font-bold text-midnight-navy">
            {mode === "create" ? "Add New Project" : `Edit: ${initialProject?.title}`}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={saving || uploading}
            onClick={() => submitProject("draft")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-pure-white px-4 py-2.5 text-sm font-semibold text-midnight-navy hover:bg-ice-white disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            Save as Draft
          </button>
          <button
            type="button"
            disabled={saving || uploading}
            onClick={() => submitProject("published")}
            className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-pure-white hover:bg-royal-blue/90 disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {saving ? "Saving..." : "Publish Project"}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              Project Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Enterprise AI Knowledge Hub"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Category *
                </label>
                <input
                  type="text"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="AI Strategy, SaaS, Automation..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-midnight-navy mb-1">
                Short Description * (shown on portfolio cards)
              </label>
              <textarea
                rows={2}
                required
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                placeholder="Concise 1-2 sentence summary..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-midnight-navy mb-1">
                Full Project Description *
              </label>
              <textarea
                rows={5}
                required
                value={fullDescription}
                onChange={(e) => setFullDescription(e.target.value)}
                placeholder="Detailed overview of the business problem, solution architecture, and outcomes..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Technologies &amp; Tools (comma-separated)
                </label>
                <input
                  type="text"
                  value={technologiesText}
                  onChange={(e) => setTechnologiesText(e.target.value)}
                  placeholder="Next.js, TypeScript, Python, OpenAI"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Completion Date &amp; Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={completionDate}
                    onChange={(e) => setCompletionDate(e.target.value)}
                    placeholder="e.g. 2026"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={projectStatus}
                    onChange={(e) => setProjectStatus(e.target.value)}
                    placeholder="Completed"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-midnight-navy mb-1">
                Key Features (one per line)
              </label>
              <textarea
                rows={3}
                value={keyFeaturesText}
                onChange={(e) => setKeyFeaturesText(e.target.value)}
                placeholder={"Automated workflow routing\nRole-based access control"}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-midnight-navy mb-1">
                Challenges &amp; Solutions
              </label>
              <textarea
                rows={3}
                value={challengesSolutions}
                onChange={(e) => setChallengesSolutions(e.target.value)}
                placeholder="Key business or technical challenges solved..."
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Live URL
                </label>
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  GitHub / Repository URL
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          {/* SEO & Social Metadata */}
          <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              SEO &amp; Social Metadata
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="auto-generated-from-title"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  SEO Title
                </label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="Custom search engine title"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-midnight-navy mb-1">
                Meta Description
              </label>
              <textarea
                rows={2}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Search snippet description (140-160 characters recommended)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Canonical URL (optional)
                </label>
                <input
                  type="url"
                  value={canonicalUrl}
                  onChange={(e) => setCanonicalUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Cover Image Alt Text
                </label>
                <input
                  type="text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  placeholder="Descriptive alt text for image SEO"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Social Sharing Title (OG)
                </label>
                <input
                  type="text"
                  value={socialTitle}
                  onChange={(e) => setSocialTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-midnight-navy mb-1">
                  Social Sharing Description (OG)
                </label>
                <input
                  type="text"
                  value={socialDescription}
                  onChange={(e) => setSocialDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 text-sm text-midnight-navy cursor-pointer">
              <input
                type="checkbox"
                checked={noindex}
                onChange={(e) => setNoindex(e.target.checked)}
                className="rounded border-slate-300"
              />
              Set <code className="text-xs bg-ice-white px-1.5 py-0.5 rounded">noindex</code> (exclude from search engines)
            </label>
          </div>
        </div>

        {/* Media & Visibility Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              Display Options
            </h2>
            <label className="flex items-center justify-between rounded-xl bg-ice-white p-3.5 cursor-pointer">
              <span className="text-sm font-semibold text-midnight-navy">
                Featured Project
              </span>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-royal-blue"
              />
            </label>
          </div>

          {/* Thumbnail Upload */}
          <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              Cover / Thumbnail Image
            </h2>
            {thumbnailUrl && (
              <div className="relative rounded-xl overflow-hidden border border-slate-200">
                <img
                  src={thumbnailUrl}
                  alt={imageAlt || "Thumbnail preview"}
                  className="w-full h-44 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setThumbnailUrl("")}
                  className="absolute top-2 right-2 rounded-lg bg-pure-white/90 p-1.5 text-red-600 shadow cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
            <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-royal-blue/30 bg-ice-white/50 p-5 text-center cursor-pointer hover:bg-ice-white transition-colors">
              <Upload className="w-6 h-6 text-royal-blue mb-2" />
              <span className="text-xs font-semibold text-midnight-navy">
                {uploading ? "Uploading..." : "Upload Cover Image (JPG, PNG, WebP)"}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file, "thumbnail");
                }}
              />
            </label>
          </div>

          {/* Gallery Images */}
          <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4">
            <h2 className="font-display text-lg font-bold text-midnight-navy">
              Gallery Images
            </h2>
            {galleryImages.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5">
                {galleryImages.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="relative rounded-xl overflow-hidden border border-slate-200"
                  >
                    <img
                      src={imgUrl}
                      alt={`Gallery ${idx + 1}`}
                      className="w-full h-24 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryImages((prev) =>
                          prev.filter((_, i) => i !== idx)
                        )
                      }
                      className="absolute top-1 right-1 rounded bg-pure-white/90 p-1 text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <label className="flex items-center justify-center gap-2 rounded-xl border border-royal-blue/30 bg-pure-white px-4 py-2.5 text-xs font-semibold text-royal-blue cursor-pointer hover:bg-ice-white">
              <ImagePlus className="w-4 h-4" />
              Add Gallery Image
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file, "gallery");
                }}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
