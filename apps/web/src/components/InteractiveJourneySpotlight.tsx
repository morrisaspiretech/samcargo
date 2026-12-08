"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Pause, Play } from "lucide-react";

export interface JourneyStage {
  title: string;
  detail: string;
  keyCheck: string;
}

export function InteractiveJourneySpotlight({ stages }: { stages: JourneyStage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || stages.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, stages.length]);

  const current = stages[activeIndex] ?? stages[0];
  if (!current) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-4"
    >
      {/* Active Stage Spotlight */}
      <div className="rounded-2xl border border-white/15 bg-[#071A35]/85 p-6 text-white backdrop-blur-md transition-all duration-300">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-[#F2A900] px-2.5 py-1 font-mono text-xs font-bold text-[#0B2348]">
              {String(activeIndex + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
            </span>
            <h2 className="text-lg font-bold text-white sm:text-xl">{current.title}</h2>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/quote"
              className="group inline-flex items-center gap-1.5 border-b-2 border-[#F2A900] pb-0.5 text-xs font-bold text-white hover:text-[#F2A900]"
            >
              Start Your Shipment Review
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <button
              type="button"
              aria-label={paused ? "Resume automatic stage cycle" : "Pause automatic stage cycle"}
              onClick={() => setPaused((p) => !p)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-300 hover:border-[#F2A900] hover:text-[#F2A900]"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
          <p className="text-sm leading-relaxed text-slate-200 md:col-span-7">{current.detail}</p>
          <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-slate-200 md:col-span-5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
            <span>{current.keyCheck}</span>
          </div>
        </div>
      </div>

      {/* Numbered Stage Selector Strip */}
      <div
        role="tablist"
        aria-label="Import clearing journey stages"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
      >
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.title}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveIndex(idx);
                setPaused(true);
              }}
              className={`btn-tactile flex flex-col items-start rounded-xl border p-3 text-left transition-all duration-300 ${
                isActive
                  ? "border-[#F2A900] bg-[#F2A900] text-[#0B2348] shadow-lg"
                  : "border-white/20 bg-[#071A35]/75 text-white backdrop-blur-md hover:border-[#F2A900]/70 hover:bg-[#0B2348]/90"
              }`}
            >
              <span
                className={`font-mono text-xs font-bold ${
                  isActive ? "text-[#0B2348]" : "text-[#F2A900]"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 line-clamp-2 text-xs font-bold leading-snug">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
