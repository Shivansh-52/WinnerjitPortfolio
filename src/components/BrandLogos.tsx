import React from "react";

interface LogoProps {
  className?: string;
}

/**
 * Winnerjit Singh Rathor Personal Logo
 * Diamond frame with Royal Blue & Midnight Navy "W" and restrained Orange swoosh accent.
 */
export function PersonalLogoMark({ className = "w-11 h-11" }: LogoProps) {
  return (
    <img
      src="/images/winnerjit-mark.png"
      alt="Winnerjit Singh Rathor Logo"
      className={`object-contain mix-blend-multiply ${className}`}
    />
  );
}

export function PersonalLogoFull({
  className = "",
  showSubtitle = true,
}: {
  className?: string;
  showSubtitle?: boolean;
}) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <PersonalLogoMark className="w-10 h-10 shrink-0" />
      <div className="flex items-center gap-3">
        <div className="leading-none">
          <div className="font-display text-sm sm:text-base font-bold tracking-wider text-midnight-navy uppercase">
            Winnerjit Singh
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="h-[1.5px] w-4 bg-accent-orange rounded-full" />
            <span className="font-display text-[10px] sm:text-[11px] font-bold tracking-[0.28em] text-accent-orange uppercase">
              Rathor
            </span>
            <span className="h-[1.5px] w-4 bg-accent-orange rounded-full" />
          </div>
        </div>
        {showSubtitle && (
          <div className="hidden lg:flex items-center pl-3 border-l border-slate-200 text-xs leading-tight text-slate-grey font-medium">
            <span>
              AI &amp; Business
              <br />
              Technology Strategist
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Waho Innovations Company Logo
 */
export function WahoInnovationsLogo({ className = "w-10 h-10" }: LogoProps) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-pure-white p-1.5 shadow-sm ${className}`}
    >
      <img
        src="/images/winnerjit-mark.png"
        alt="Waho Innovations Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}
