import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export interface BadgeProps {
  children: React.ReactNode;
  tone?: "navy" | "gold" | "success" | "error" | "warn" | "neutral";
  className?: string;
}

const BADGE_TONE_CLASSES: Record<NonNullable<BadgeProps["tone"]>, string> = {
  navy: "bg-[#0B2348] text-white",
  gold: "bg-[#F2A900] text-[#0B2348]",
  success: "bg-[#ECFDF3] text-[#176B45] border border-[#ABEFC6]",
  error: "bg-[#FEF3F2] text-[#B42318] border border-[#FECDCA]",
  warn: "bg-[#FFF9EB] text-[#8A5300] border border-[#FDE29B]",
  neutral: "bg-[#F2F5F9] text-[#202A36] border border-[#D8E0EB]",
};

export function Badge({ children, tone = "neutral", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold leading-none ${BADGE_TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface NoticeBannerProps {
  title: string;
  children: React.ReactNode;
  tone?: "info" | "warn" | "success" | "error";
  className?: string;
}

const NOTICE_STYLES: Record<NonNullable<NoticeBannerProps["tone"]>, string> = {
  info: "border-[#B9C8DC] bg-[#F2F5F9] text-[#0B2348]",
  warn: "border-[#F2A900] bg-[#FFF9EB] text-[#5C3700]",
  success: "border-[#176B45] bg-[#ECFDF3] text-[#125335]",
  error: "border-[#B42318] bg-[#FEF3F2] text-[#8A1C13]",
};

export function NoticeBanner({
  title,
  children,
  tone = "info",
  className = "",
}: NoticeBannerProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "note"}
      className={`rounded-lg border-l-4 p-4 text-sm ${NOTICE_STYLES[tone]} ${className}`}
    >
      <p className="font-semibold">{title}</p>
      <div className="mt-1 leading-relaxed">{children}</div>
    </div>
  );
}

export function OwnerConfirmCallout({
  code,
  children,
}: {
  code: string;
  children: React.ReactNode;
}) {
  return (
    <NoticeBanner tone="warn" title={`Owner Verification Pending (${code})`} className="my-4">
      {children}
    </NoticeBanner>
  );
}
