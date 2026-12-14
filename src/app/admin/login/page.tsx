"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, Mail } from "lucide-react";
import { PersonalLogoMark } from "@/components/BrandLogos";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/me", { cache: "no-store" })
      .then((res) => {
        if (res.ok) {
          router.replace("/admin/dashboard");
        }
      })
      .catch(() => {});
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid credentials.");
      }
      router.replace("/admin/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ice-white flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-pure-white border border-slate-200/80 shadow-soft p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto inline-flex p-2.5 rounded-2xl bg-ice-white border border-royal-blue/15">
            <PersonalLogoMark className="w-12 h-12" />
          </div>
          <h1 className="font-display text-2xl font-bold text-midnight-navy">
            Portfolio Admin Login
          </h1>
          <p className="text-sm text-slate-grey">
            Sign in to manage projects, ventures, insights, and SEO settings.
          </p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold text-midnight-navy mb-1.5"
            >
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@winnerjit.com"
                className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-midnight-navy mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-royal-blue py-3 text-sm font-semibold text-pure-white shadow-soft hover:bg-royal-blue/90 disabled:opacity-60 transition-all cursor-pointer"
          >
            {loading ? "Signing in..." : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="pt-2 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-grey hover:text-royal-blue transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
