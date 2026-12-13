"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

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

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + stages.length) % stages.length);
    setPaused(true);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % stages.length);
    setPaused(true);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-3.5"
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

          <div className="flex flex-wrap items-center gap-3">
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

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous clearing stage"
                onClick={goPrev}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 hover:border-[#F2A900] hover:text-[#F2A900]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={paused ? "Resume automatic stage cycle" : "Pause automatic stage cycle"}
                onClick={() => setPaused((p) => !p)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 hover:border-[#F2A900] hover:text-[#F2A900]"
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next clearing stage"
                onClick={goNext}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 hover:border-[#F2A900] hover:text-[#F2A900]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
          <p className="text-sm leading-relaxed text-slate-200 md:col-span-7">{current.detail}</p>
          <div className="border-l-2 border-[#F2A900] pl-4 text-xs text-slate-200 md:col-span-5">
            <p className="font-bold uppercase tracking-wider text-[#F2A900]">Key Check</p>
            <p className="mt-1 leading-relaxed">{current.keyCheck}</p>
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
              className={`btn-tactile group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-300 ${
                isActive
                  ? "border-[#F2A900] bg-[#F2A900] text-[#0B2348] shadow-lg"
                  : "border-white/20 bg-[#071A35]/80 text-white backdrop-blur-md hover:border-[#F2A900]/70 hover:bg-[#0B2348]/95"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs font-bold ${
                    isActive ? "text-[#0B2348]" : "text-[#F2A900]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <ArrowRight
                  className={`h-3 w-3 transition-transform ${
                    isActive
                      ? "text-[#0B2348]"
                      : "text-white/30 group-hover:text-[#F2A900] group-hover:translate-x-0.5"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <span className="mt-1.5 text-xs font-bold leading-snug">{stage.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
