"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Gift, Menu, X } from "lucide-react";
import { PersonalLogoFull } from "./BrandLogos";

const HOME_SECTIONS = [
  "home",
  "about",
  "expertise",
  "ventures",
  "insights",
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      if (pathname !== "/") return;

      const scrollPos = window.scrollY + 140;
      let current = "home";
      for (const id of HOME_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { key: "home", label: "Home", href: "/#home" },
    { key: "about", label: "About", href: "/#about" },
    { key: "expertise", label: "Expertise", href: "/#expertise" },
    { key: "experience", label: "Experience", href: "/experience" },
    { key: "ventures", label: "Ventures", href: "/ventures" },
    { key: "insights", label: "Insights", href: "/insights" },
    { key: "contact", label: "Contact", href: "/contact" },
  ];

  const getIsActive = (key: string) => {
    if (pathname === "/contact") return key === "contact";
    if (pathname.startsWith("/experience")) return key === "experience";
    if (pathname.startsWith("/ventures")) return key === "ventures";
    if (pathname.startsWith("/insights")) return key === "insights";
    if (pathname === "/") return activeSection === key;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-pure-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/70"
          : "bg-pure-white/90 backdrop-blur-sm border-b border-slate-100"
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Far Left Logo */}
          <Link href="/#home" className="shrink-0 focus:outline-none">
            <PersonalLogoFull />
          </Link>

          {/* Spread Navigation Links with Sliding Orange Underline */}
          <nav
            className="hidden xl:flex items-center justify-center gap-7 flex-1"
            aria-label="Main Navigation"
          >
            {navLinks.map((item) => {
              const isActive = getIsActive(item.key);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => {
                    if (HOME_SECTIONS.includes(item.key)) {
                      setActiveSection(item.key);
                    }
                  }}
                  className={`relative text-sm font-semibold transition-colors py-2 whitespace-nowrap ${
                    isActive
                      ? "text-[#4169E1]"
                      : "text-midnight-navy/80 hover:text-[#4169E1]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-orange-slider"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#F97316] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Far Right CTA */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Link
              href="/spin-and-win"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#4169E1]/25 bg-ice-white px-4 py-2.5 text-xs font-semibold text-[#4169E1] hover:bg-[#4169E1]/10 transition-colors"
            >
              <Gift className="w-3.5 h-3.5 text-[#F97316]" />
              Free Session
            </Link>
            <Link
              href="/contact"
              data-track="cta_consultation_nav"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4169E1] px-5 py-2.5 text-sm font-semibold text-pure-white shadow-sm hover:bg-[#1D4ED8] transition-all hover:shadow-md"
            >
              <Calendar className="w-4 h-4" />
              Book a Consultation
            </Link>
          </div>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-midnight-navy hover:bg-ice-white transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-pure-white px-5 pb-6 pt-3 shadow-lg">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              const isActive = getIsActive(item.key);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    isActive
                      ? "bg-ice-white text-[#4169E1] border-l-4 border-[#F97316]"
                      : "text-midnight-navy hover:bg-ice-white hover:text-[#4169E1]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4169E1] px-5 py-3 text-sm font-semibold text-pure-white shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                Book a Consultation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
