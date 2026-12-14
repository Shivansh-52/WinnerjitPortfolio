"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Layers, Rocket, TrendingUp } from "lucide-react";

export function LoadingScreen() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  const [visible, setVisible] = useState(!isAdmin);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isAdmin) {
      setVisible(false);
      return;
    }

    // Always start at the top Hero section on page load / refresh
    if (pathname === "/") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo(0, 0);
    }

    // Runs cleanly on every initial load and browser refresh
    setVisible(true);
    setProgress(0);

    const start = performance.now();
    const duration = 2300;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth sine-in-out / cubic ease-out for silky number progression
      const eased = 1 - Math.pow(1 - ratio, 2.6);
      setProgress(Math.min(100, Math.round(eased * 100)));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
        }, 320);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isAdmin]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-pure-white overflow-hidden"
          aria-label="Loading Winnerjit Singh Rathor Portfolio"
        >
          {/* Flowing Top-Left Royal Blue & Orange Wave */}
          <motion.svg
            viewBox="0 0 520 340"
            fill="none"
            animate={{ x: [0, 10, 0], y: [0, 6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-2 -left-2 w-[310px] sm:w-[460px] md:w-[540px] h-auto"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="tlBlue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#4169E1" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="tlOrange" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FDBA74" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 0H360C250 45 140 120 0 215V0Z"
              fill="url(#tlBlue)"
              opacity="0.22"
            />
            <path
              d="M0 0H210C155 60 85 110 0 150V0Z"
              fill="url(#tlBlue)"
              opacity="0.9"
            />
            <path
              d="M0 110C45 95 72 108 55 150C38 182 16 196 0 202V110Z"
              fill="url(#tlOrange)"
            />
            <path
              d="M0 245C155 215 265 115 395 0"
              stroke="#4169E1"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            <path
              d="M0 265C170 230 285 128 425 0"
              stroke="#4169E1"
              strokeOpacity="0.1"
              strokeWidth="1.2"
            />
          </motion.svg>

          {/* Flowing Bottom-Right Royal Blue & Orange Wave */}
          <motion.svg
            viewBox="0 0 520 340"
            fill="none"
            animate={{ x: [0, -10, 0], y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-2 -right-2 w-[310px] sm:w-[460px] md:w-[540px] h-auto"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="brBlue" x1="1" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#4169E1" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="brOrange" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <path
              d="M520 340H140C255 280 385 190 520 110V340Z"
              fill="url(#brBlue)"
              opacity="0.22"
            />
            <path
              d="M520 135C445 155 375 195 335 235C405 210 470 198 520 205V135Z"
              fill="url(#brOrange)"
            />
            <path
              d="M520 340H265C335 265 425 215 520 190V340Z"
              fill="url(#brBlue)"
              opacity="0.9"
            />
            <path
              d="M110 340C255 265 390 175 520 75"
              stroke="#4169E1"
              strokeOpacity="0.16"
              strokeWidth="1.2"
            />
            <path
              d="M145 340C285 270 405 185 520 95"
              stroke="#4169E1"
              strokeOpacity="0.1"
              strokeWidth="1.2"
            />
          </motion.svg>

          {/* Center Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center px-6 text-center max-w-lg w-full"
          >
            <img
              src="/images/winnerjit-logo.jpg"
              alt="Winnerjit Singh Rathor"
              className="w-72 sm:w-80 h-auto object-contain mix-blend-multiply"
            />

            <p className="mt-4 text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-midnight-navy/85 uppercase">
              AI &amp; BUSINESS TECHNOLOGY STRATEGIST
            </p>

            {/* Smooth Progress Bar + Crisp Tabular Percentage */}
            <div className="mt-9 w-full max-w-sm flex items-center gap-4">
              <div className="relative h-2.5 flex-1 rounded-full bg-royal-blue/15 overflow-visible">
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-[#4169E1] via-[#2563EB] to-[#1D4ED8]"
                  style={{ width: `${progress}%` }}
                >
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 h-3.5 w-3.5 rounded-full bg-[#93C5FD] shadow-[0_0_12px_4px_rgba(37,99,235,0.65)] ring-2 ring-white" />
                </div>
              </div>
              <span className="font-display text-base font-bold text-[#1D4ED8] tabular-nums w-12 text-right">
                {progress}%
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-grey">
              Loading your experience...
            </p>

            <div className="mt-8 flex items-center gap-6 sm:gap-7 text-[#1D4ED8]">
              <Cpu className="w-5 h-5 stroke-[1.75]" />
              <span className="h-5 w-px bg-slate-200" />
              <Layers className="w-5 h-5 stroke-[1.75]" />
              <span className="h-5 w-px bg-slate-200" />
              <TrendingUp className="w-5 h-5 stroke-[1.75]" />
              <span className="h-5 w-px bg-slate-200" />
              <Rocket className="w-5 h-5 stroke-[1.75]" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
