"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Save, Upload, X } from "lucide-react";

interface EditField {
  key: string;
  label: string;
  type: "text" | "textarea" | "image";
  value: string;
}

interface AdminQuickEditProps {
  title: string;
  fields: EditField[];
  className?: string;
}

export function AdminQuickEdit({
  title,
  fields,
  className = "",
}: AdminQuickEditProps) {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const f of fields) init[f.key] = f.value;
    return init;
  });
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/me")
      .then((res) => {
        if (active && res.ok) setIsAdmin(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!isAdmin) return null;

  const handleImageUpload = async (key: string, file: File) => {
    setUploadingKey(key);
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
      setValues((prev) => ({ ...prev, [key]: data.url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploadingKey(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed to save changes.");
      setOpen(false);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title={`Edit ${title}`}
        className={`inline-flex items-center gap-1.5 rounded-full bg-midnight-navy/90 text-pure-white px-3 py-1.5 text-xs font-semibold shadow-lg border border-white/20 hover:bg-[#0052FF] transition-colors cursor-pointer ${className}`}
      >
        <Pencil className="w-3.5 h-3.5" />
        Edit
      </button>

      {open && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-midnight-navy/60 backdrop-blur-xs px-4 py-6">
          <div className="w-full max-w-lg rounded-3xl bg-pure-white border border-slate-200 shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-lg font-bold text-midnight-navy">
                Edit {title}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-grey hover:bg-ice-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              {fields.map((field) => (
                <div key={field.key} className="space-y-1.5">
                  <label className="block text-xs font-semibold text-midnight-navy">
                    {field.label}
                  </label>
                  {field.type === "image" ? (
                    <div className="space-y-2.5">
                      {values[field.key] && (
                        <img
                          src={values[field.key]}
                          alt={field.label}
                          className="h-36 w-full object-contain rounded-xl bg-ice-white border border-slate-200 p-2"
                        />
                      )}
                      <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#4169E1]/35 bg-ice-white/60 px-4 py-3 text-xs font-semibold text-[#4169E1] cursor-pointer hover:bg-ice-white">
                        <Upload className="w-4 h-4" />
                        {uploadingKey === field.key
                          ? "Uploading..."
                          : "Upload New Image"}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleImageUpload(field.key, f);
                          }}
                        />
                      </label>
                    </div>
                  ) : field.type === "textarea" ? (
                    <textarea
                      rows={4}
                      value={values[field.key] || ""}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-midnight-navy"
                    />
                  ) : (
                    <input
                      type="text"
                      value={values[field.key] || ""}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-midnight-navy"
                    />
                  )}
                </div>
              ))}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-midnight-navy cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingKey !== null}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0052FF] px-5 py-2 text-sm font-semibold text-pure-white hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
