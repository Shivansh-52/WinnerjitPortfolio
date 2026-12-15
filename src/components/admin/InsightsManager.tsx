"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, Eye, EyeOff, Plus, RotateCw, Trash2 } from "lucide-react";
import type { InsightRecord } from "@/lib/cms";

export function InsightsManager({
  initialInsights,
}: {
  initialInsights: InsightRecord[];
}) {
  const router = useRouter();
  const [articles, setArticles] = useState<InsightRecord[]>(initialInsights);
  const [showNew, setShowNew] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMsg, setSyncMsg] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("AI & Technology");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [readTime, setReadTime] = useState("5 min read");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [status, setStatus] = useState<"published" | "draft">("published");

  const handleSyncNews = async () => {
    setSyncing(true);
    setSyncMsg(null);
    try {
      const res = await fetch("/api/admin/insights/sync", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setSyncMsg(
          `Checked ${data.checkedFeeds} feeds and added ${data.added} new AI / Drupal / WordPress / Security posts.`
        );
        const fresh = await fetch("/api/admin/insights").then((r) => r.json());
        if (fresh.insights) setArticles(fresh.insights);
        router.refresh();
      } else {
        setSyncMsg("Failed to sync news feeds.");
      }
    } catch {
      setSyncMsg("Network error while syncing feeds.");
    } finally {
      setSyncing(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/insights", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        category,
        excerpt,
        content,
        read_time: readTime,
        seo_title: seoTitle,
        seo_description: seoDescription,
        status,
      }),
    });
    if (res.ok) {
      setShowNew(false);
      setTitle("");
      setExcerpt("");
      setContent("");
      setSeoTitle("");
      setSeoDescription("");
      const fresh = await fetch("/api/admin/insights").then((r) => r.json());
      if (fresh.insights) setArticles(fresh.insights);
      router.refresh();
    }
  };

  const toggleStatus = async (article: InsightRecord) => {
    const next = article.status === "published" ? "draft" : "published";
    const res = await fetch("/api/admin/insights", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: article.id, status: next }),
    });
    if (res.ok) {
      setArticles((prev) =>
        prev.map((a) => (a.id === article.id ? { ...a, status: next } : a))
      );
      router.refresh();
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/admin/insights?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-midnight-navy">
            Insights &amp; Articles Management
          </h1>
          <p className="text-sm text-slate-grey">
            Auto-sync AI, Drupal, WordPress &amp; Security news or publish your
            own custom articles.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={syncing}
            onClick={handleSyncNews}
            className="inline-flex items-center gap-2 rounded-xl border border-royal-blue/30 bg-pure-white px-4 py-2.5 text-sm font-semibold text-royal-blue hover:bg-ice-white disabled:opacity-60 cursor-pointer"
          >
            <RotateCw className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Syncing News..." : "Sync AI & Tech News"}
          </button>
          <button
            type="button"
            onClick={() => setShowNew((p) => !p)}
            className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Custom Post
          </button>
        </div>
      </div>

      {syncMsg && (
        <div className="rounded-xl bg-royal-blue/10 border border-royal-blue/20 px-4 py-3 text-sm font-medium text-royal-blue">
          {syncMsg}
        </div>
      )}

      {showNew && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl bg-pure-white border border-royal-blue/30 p-6 shadow-soft space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-midnight-navy">
            Create Custom Article
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Article Title"
              className="sm:col-span-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <textarea
            rows={2}
            required
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Short excerpt"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <textarea
            rows={6}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Article body (separate paragraphs with a blank line)"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              placeholder="5 min read"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder="SEO Title (optional)"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value === "draft" ? "draft" : "published")
              }
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <option value="published">Publish Immediately</option>
              <option value="draft">Save as Draft</option>
            </select>
          </div>
          <input
            type="text"
            value={seoDescription}
            onChange={(e) => setSeoDescription(e.target.value)}
            placeholder="SEO Meta Description (optional)"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Save Article
            </button>
            <button
              type="button"
              onClick={() => setShowNew(false)}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {articles.map((article) => (
          <div
            key={article.id}
            className="rounded-2xl bg-pure-white border border-slate-200/80 p-5 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display font-bold text-midnight-navy">
                  {article.title}
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    article.status === "published"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {article.status}
                </span>
                {article.source_name && (
                  <span className="rounded-full bg-ice-white px-2.5 py-0.5 text-[11px] font-semibold text-royal-blue">
                    {article.source_name}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-grey mt-1">
                {article.category} &middot; /insights/{article.slug}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleStatus(article)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                {article.status === "published" ? (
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
              {article.status === "published" && (
                <Link
                  href={`/insights/${article.slug}`}
                  target="_blank"
                  className="p-2 rounded-lg border border-slate-200 text-slate-grey hover:text-royal-blue"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
              )}
              <button
                type="button"
                onClick={() => handleDelete(article.id)}
                className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
