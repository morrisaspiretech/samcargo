import React from "react";
import Image from "next/image";

export function BrandLogo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const primaryText = variant === "dark" ? "text-white" : "text-[#0B2348]";
  const subText = variant === "dark" ? "text-slate-300" : "text-[#4E5968]";

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap">
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5 shadow-sm ring-1 ring-[#D8E0EB]/70">
        <Image
          src="/images/samkn-logo-emblem.png"
          alt="SAM KN CARGO emblem"
          width={88}
          height={88}
          priority
          className="h-full w-full object-contain"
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
