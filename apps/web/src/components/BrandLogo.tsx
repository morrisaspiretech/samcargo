import React from "react";
import Image from "next/image";

export function BrandLogo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const primaryText = variant === "dark" ? "text-white" : "text-[#0B2348]";
  const subText = variant === "dark" ? "text-slate-300" : "text-[#4E5968]";

  return (
    <span className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
      <span
        className={`relative inline-flex h-11 w-12 shrink-0 items-center justify-center overflow-hidden ${
          variant === "dark" ? "rounded-lg bg-white px-0.5" : ""
        }`}
      >
        <Image
          src="/images/samkn-logo-emblem.png"
          alt="SAM KN CARGO emblem"
          width={96}
          height={96}
          priority
          className="h-full w-full scale-125 object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight sm:text-xl">
          <span className={primaryText}>SAM KN </span>
          <span className="text-[#F2A900]">CARGO</span>
        </span>
        <span className={`mt-1 text-[9.5px] font-bold uppercase tracking-wider ${subText}`}>
          Clearing • Forwarding • Logistics
        </span>
      </span>
    </span>
  );
}
