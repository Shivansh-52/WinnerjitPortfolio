"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  Mail,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { SPIN_OFFERS, SpinOffer } from "@/data/portfolio";

const SEGMENT_COLORS = [
  "#4169E1",
  "#0B132B",
  "#5B82F0",
  "#172554",
  "#4169E1",
  "#1E293B",
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlice(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return [
    "M",
    cx,
    cy,
    "L",
    start.x,
    start.y,
    "A",
    r,
    r,
    0,
    largeArc,
    0,
    end.x,
    end.y,
    "Z",
  ].join(" ");
}

export function SpinAndWinSection() {
  const router = useRouter();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<SpinOffer | null>(null);
  const [claimEmail, setClaimEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);

  const count = SPIN_OFFERS.length;
  const sliceAngle = 360 / count;

  const handleSpin = () => {
    if (spinning) return;
    setEmailError(null);
    setSpinning(true);

    const targetIndex = Math.floor(Math.random() * count);
    const centerAngle = targetIndex * sliceAngle + sliceAngle / 2;
    const extraSpins = 5 * 360;
    const currentMod = rotation % 360;
    const targetMod = (360 - centerAngle + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + extraSpins + delta;

    setRotation(nextRotation);

    setTimeout(() => {
      setSpinning(false);
      setSelectedOffer(SPIN_OFFERS[targetIndex]);
    }, 4200);
  };

  const handleClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOffer) return;

    const trimmed = claimEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setEmailError("Please enter a valid email address to claim your offer.");
      return;
    }

    setEmailError(null);
    router.push(
      `/contact?offer=${encodeURIComponent(selectedOffer.label)}&email=${encodeURIComponent(trimmed)}`
    );
  };

  return (
    <section
      id="spin-and-win"
      className="py-14 sm:py-24 bg-ice-white border-y border-royal-blue/10"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Wheel Column */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                <div className="w-0 h-0 border-l-[14px] border-r-[14px] border-t-[24px] border-l-transparent border-r-transparent border-t-accent-orange drop-shadow" />
              </div>

              <div
                className="w-full h-full rounded-full shadow-soft border-8 border-pure-white bg-pure-white overflow-hidden"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: "transform 4.2s cubic-bezier(0.17, 0.67, 0.12, 0.99)",
                }}
              >
                <svg viewBox="0 0 320 320" className="w-full h-full">
                  {SPIN_OFFERS.map((offer, i) => {
                    const start = i * sliceAngle;
                    const end = start + sliceAngle;
                    const mid = start + sliceAngle / 2;
                    const labelPos = polarToCartesian(160, 160, 102, mid);

                    return (
                      <g key={offer.id}>
                        <path
                          d={describeSlice(160, 160, 158, start, end)}
                          fill={SEGMENT_COLORS[i % SEGMENT_COLORS.length]}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          fill="#FFFFFF"
                          fontSize="10.5"
                          fontWeight="700"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${mid - 90}, ${labelPos.x}, ${labelPos.y})`}
                        >
                          {offer.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                  <circle
                    cx="160"
                    cy="160"
                    r="26"
                    fill="#FFFFFF"
                    stroke="#4169E1"
                    strokeWidth="4"
                  />
                  <circle cx="160" cy="160" r="8" fill="#F97316" />
                </svg>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSpin}
              disabled={spinning}
              className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-royal-blue px-7 py-3.5 text-sm sm:text-base font-semibold text-pure-white shadow-soft hover:bg-royal-blue/90 disabled:opacity-60 transition-all cursor-pointer"
            >
              <RotateCw className={`w-4 h-4 ${spinning ? "animate-spin" : ""}`} />
              {spinning ? "Spinning..." : "Spin for a Free Session"}
            </button>
          </div>

          {/* Info & Claim Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-royal-blue/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-royal-blue uppercase">
              <Gift className="w-3.5 h-3.5" />
              Spin &amp; Win
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
              Unlock a Complimentary{" "}
              <span className="text-royal-blue">Strategy Assessment</span>
            </h2>

            <p className="text-base text-slate-grey leading-relaxed">
              Spin the wheel to unlock a complimentary consultation or practical
              assessment—no percentage discounts, just real strategic value for
              your business.
            </p>

            {selectedOffer ? (
              <form
                onSubmit={handleClaim}
                className="rounded-2xl bg-pure-white border-2 border-royal-blue/30 p-6 shadow-soft space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-orange">
                  <Sparkles className="w-4 h-4" />
                  Unlocked Offer
                </div>
                <h3 className="font-display text-2xl font-bold text-midnight-navy">
                  {selectedOffer.label}
                </h3>
                <p className="text-sm text-slate-grey leading-relaxed">
                  {selectedOffer.description}
                </p>
                <div className="rounded-xl bg-ice-white p-3.5 text-xs text-midnight-navy space-y-1">
                  <p>
                    <span className="font-bold">Eligibility:</span>{" "}
                    {selectedOffer.eligibility}
                  </p>
                  <p>
                    <span className="font-bold">How to Claim:</span> Enter your
                    email below and click Claim—your offer and email will be
                    pre-filled automatically on the Contact form.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="claim-email"
                    className="block text-xs font-semibold text-midnight-navy mb-1.5"
                  >
                    Your Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="claim-email"
                      type="email"
                      required
                      value={claimEmail}
                      onChange={(e) => setClaimEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none"
                    />
                  </div>
                  {emailError && (
                    <p className="mt-1.5 text-xs text-red-600">{emailError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-3 text-sm font-semibold text-pure-white hover:bg-royal-blue/90 transition-colors cursor-pointer"
                >
                  Claim &amp; Redeem {selectedOffer.label}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="rounded-2xl bg-pure-white border border-slate-200/80 p-6 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-midnight-navy">
                  Included Complimentary Offers
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SPIN_OFFERS.map((offer) => (
                    <div
                      key={offer.id}
                      className="flex items-center gap-2 text-sm text-midnight-navy"
                    >
                      <CheckCircle2 className="w-4 h-4 text-royal-blue shrink-0" />
                      <span>{offer.label}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <label
                    htmlFor="pre-spin-email"
                    className="block text-xs font-semibold text-midnight-navy"
                  >
                    Enter your email (optional before spinning)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="pre-spin-email"
                      type="email"
                      value={claimEmail}
                      onChange={(e) => setClaimEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-2.5 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
