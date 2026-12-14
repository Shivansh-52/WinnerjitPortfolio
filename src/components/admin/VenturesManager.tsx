"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Save, Trash2 } from "lucide-react";
import type { VentureRecord } from "@/lib/cms";

export function VenturesManager({
  initialVentures,
}: {
  initialVentures: VentureRecord[];
}) {
  const router = useRouter();
  const [ventures, setVentures] = useState<VentureRecord[]>(initialVentures);
  const [editing, setEditing] = useState<VentureRecord | null>(null);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [statusLabel, setStatusLabel] = useState("Exploring Initiative");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const openEdit = (v: VentureRecord) => {
    setCreating(false);
    setEditing(v);
    setName(v.name);
    setStatusLabel(v.status_label);
    setTagline(v.tagline);
    setDescription(v.description);
    setTagsText(v.tags.join(", "));
    setSeoTitle(v.seo_title);
    setSeoDescription(v.seo_description);
  };

  const openNew = () => {
    setEditing(null);
    setCreating(true);
    setName("");
    setStatusLabel("Exploring Initiative");
    setTagline("");
    setDescription("");
    setTagsText("");
    setSeoTitle("");
    setSeoDescription("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (editing) {
      const res = await fetch("/api/admin/ventures", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing.id,
          name,
          status_label: statusLabel,
          tagline,
          description,
          tags,
          seo_title: seoTitle,
          seo_description: seoDescription,
        }),
      });
      if (res.ok) {
        setMessage(`Updated "${name}".`);
        setEditing(null);
        router.refresh();
        const fresh = await fetch("/api/admin/ventures").then((r) => r.json());
        if (fresh.ventures) setVentures(fresh.ventures);
      }
    } else if (creating) {
      const res = await fetch("/api/admin/ventures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          status_label: statusLabel,
          tagline,
          description,
          tags,
          seo_title: seoTitle,
          seo_description: seoDescription,
        }),
      });
      if (res.ok) {
        setMessage(`Created "${name}".`);
        setCreating(false);
        router.refresh();
        const fresh = await fetch("/api/admin/ventures").then((r) => r.json());
        if (fresh.ventures) setVentures(fresh.ventures);
      }
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/admin/ventures?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setVentures((prev) => prev.filter((v) => v.id !== id));
      setMessage("Venture removed.");
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-midnight-navy">
            Ventures Management
          </h1>
          <p className="text-sm text-slate-grey">
            Manage Waho Innovations and exploratory initiatives with clear
            development-status labels.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-4 py-2.5 text-sm font-semibold text-pure-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Venture
        </button>
      </div>

      {message && (
        <div className="rounded-xl bg-royal-blue/10 px-4 py-3 text-sm font-medium text-royal-blue">
          {message}
        </div>
      )}

      {(editing || creating) && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl bg-pure-white border border-royal-blue/30 p-6 shadow-soft space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-midnight-navy">
            {editing ? `Edit Venture: ${editing.name}` : "New Venture"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Venture Name"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <select
              value={statusLabel}
              onChange={(e) => setStatusLabel(e.target.value)}
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <option value="Primary Venture">Primary Venture</option>
              <option value="Active Initiative">Active Initiative</option>
              <option value="Exploring Initiative">Exploring Initiative</option>
            </select>
          </div>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Tagline (optional)"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Venture description"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            placeholder="Tags (comma-separated)"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder="SEO Title"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              placeholder="SEO Meta Description"
              className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Venture
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setCreating(false);
              }}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ventures.map((v) => (
          <div
            key={v.id}
            className="rounded-2xl bg-pure-white border border-slate-200/80 p-5 shadow-soft flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-midnight-navy">
                  {v.name}
                </h3>
                <span className="rounded-full bg-ice-white px-3 py-0.5 text-xs font-semibold text-royal-blue">
                  {v.status_label}
                </span>
              </div>
              <p className="text-sm text-slate-grey">{v.description}</p>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => openEdit(v)}
                className="rounded-lg bg-ice-white px-3 py-1.5 text-xs font-semibold text-royal-blue hover:bg-royal-blue hover:text-white cursor-pointer"
              >
                Edit
              </button>
              {!v.is_primary && (
                <button
                  type="button"
                  onClick={() => handleDelete(v.id)}
                  className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
