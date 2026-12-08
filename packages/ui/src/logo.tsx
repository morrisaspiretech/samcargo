import React from "react";

export interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Compact brand emblem echoing the official SAM KN CARGO globe + swooping arc + cargo motif.
 * Sized cleanly for headers, footers, and small badges.
 */
export function SamKnCompactMark({
  variant = "light",
  className = "h-10 w-10",
}: LogoProps) {
  const bg = variant === "dark" ? "#0B2348" : "#0B2348";
  const ring = variant === "dark" ? "#FFFFFF" : "#FFFFFF";
  const accent = "#F2A900";

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="10" fill={bg} />
      <circle cx="22" cy="19" r="10.5" stroke={ring} strokeWidth="2" opacity="0.9" />
      <path d="M12.5 19H31.5" stroke={ring} strokeWidth="1.5" opacity="0.7" />
      <path
        d="M22 8.5C25.5 12 25.5 26 22 29.5"
        stroke={ring}
        strokeWidth="1.5"
        opacity="0.7"
      />
      <path
        d="M6.5 28.5C13 35 27.5 36.5 37.5 27"
        stroke={accent}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Master horizontal brand logo lockup matching the official SAM KN (navy) + CARGO (gold) identity.
 */
export function SamKnLogo({ variant = "light", className = "" }: LogoProps) {
  const primaryText = variant === "dark" ? "text-white" : "text-[#0B2348]";
  const subText = variant === "dark" ? "text-slate-300" : "text-[#4E5968]";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <SamKnCompactMark variant={variant} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight">
          <span className={primaryText}>SAM KN </span>
          <span className="text-[#F2A900]">CARGO</span>
        </span>
        <span className={`mt-1 text-[10px] font-semibold uppercase tracking-wider ${subText}`}>
          Clearing • Forwarding • Logistics
        </span>
      </span>
    </span>
  );
}
