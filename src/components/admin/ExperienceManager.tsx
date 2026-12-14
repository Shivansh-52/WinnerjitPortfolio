"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import type { ExperienceRecord } from "@/lib/cms";

export function ExperienceManager({
  initialItems,
}: {
  initialItems: ExperienceRecord[];
}) {
  const router = useRouter();
  const [items, setItems] = useState<ExperienceRecord[]>(initialItems);
  const [organization, setOrganization] = useState("");
  const [position, setPosition] = useState("");
  const [period, setPeriod] = useState("");
  const [sector, setSector] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/experience", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        organization,
        position,
        period,
        sector,
        description,
      }),
    });
    if (res.ok) {
      setOrganization("");
      setPosition("");
      setPeriod("");
      setSector("");
      setDescription("");
      const fresh = await fetch("/api/admin/experience").then((r) => r.json());
      if (fresh.experiences) setItems(fresh.experiences);
      router.refresh();
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/admin/experience?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-midnight-navy">
          Experience Management
        </h1>
        <p className="text-sm text-slate-grey">
          Add or remove professional experience entries displayed on your About
          and Credentials sections.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 shadow-soft space-y-4"
      >
        <h2 className="font-display text-base font-bold text-midnight-navy">
          Add Experience Entry
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Organization (e.g. University of Ottawa)"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder="Position / Role"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            required
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            placeholder="Period (e.g. 2019–Present)"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            placeholder="Sector (e.g. Government, Higher Education)"
            className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
          />
        </div>
        <textarea
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description of responsibilities and impact"
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-pure-white border border-slate-200/80 p-5 shadow-soft flex items-start justify-between gap-4"
          >
            <div>
              <div className="font-display font-bold text-midnight-navy">
                {item.position} &middot;{" "}
                <span className="text-royal-blue">{item.organization}</span>
              </div>
              <div className="text-xs text-slate-grey mt-0.5">
                {item.period} &middot; {item.sector}
              </div>
              <p className="text-sm text-slate-grey mt-2">{item.description}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(item.id)}
              className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
