"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export interface SpotlightServiceItem {
  slug: string;
  serviceType: string;
  shortTitle: string;
  h1: string;
  tagline: string;
  shortSummary: string;
  included: string[];
}

export function InteractiveServiceSpotlight({
  items,
  variant = "hero",
}: {
  items: SpotlightServiceItem[];
  variant?: "hero" | "page";
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const active = items[activeIndex] ?? items[0];
  if (!active) return null;

  const counterText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    items.length
  ).padStart(2, "0")}`;

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
    setPaused(true);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % items.length);
    setPaused(true);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="space-y-3.5"
    >
      {/* Active Spotlight Strip (Synchronized with numbered tiles below) */}
      <div className="rounded-2xl border border-white/15 bg-[#071A35]/85 p-5 text-white backdrop-blur-md transition-all duration-300 sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-4 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 rounded-md bg-[#F2A900] px-2.5 py-1 font-mono text-xs font-bold text-[#0B2348]">
              {counterText}
            </span>
            <div>
              <h2 className="text-lg font-bold text-white sm:text-xl">{active.h1}</h2>
              <p className="mt-1 text-sm text-slate-200">{active.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/services/${active.slug}`}
              className="group inline-flex items-center gap-1.5 border-b-2 border-[#F2A900] pb-0.5 text-sm font-bold text-white transition-colors hover:text-[#F2A900]"
            >
              Explore {active.shortTitle}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous service"
                onClick={goPrev}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 hover:border-[#F2A900] hover:text-[#F2A900]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={paused ? "Resume automatic service rotation" : "Pause automatic service rotation"}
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
                aria-label="Next service"
                onClick={goNext}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/5 text-slate-200 hover:border-[#F2A900] hover:text-[#F2A900]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {variant === "page" ? (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
            <p className="text-sm leading-relaxed text-slate-200 md:col-span-6">
              {active.shortSummary}
            </p>
            <ul className="space-y-2 text-xs text-slate-200 md:col-span-4">
              {active.included.slice(0, 2).map((inc, i) => (
                <li key={inc} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#F2A900]">
                    0{i + 1}
                  </span>
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
            <div className="md:col-span-2 md:text-right">
              <Link
                href={`/quote?service=${active.serviceType}`}
                className="btn-tactile inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#F2A900] px-4 py-2 text-xs font-bold text-[#0B2348] hover:bg-[#D99600]"
              >
                Request Quote
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 text-xs leading-relaxed text-slate-200 md:grid-cols-3 md:gap-5">
            {active.included.slice(0, 3).map((inc, idx) => (
              <div
                key={inc}
                className="flex items-start gap-2.5 border-l-2 border-[#F2A900]/70 pl-3"
              >
                <span className="font-mono text-[11px] font-bold text-[#F2A900]">
                  0{idx + 1}
                </span>
                <span>{inc}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Synchronized Numbered Horizontal Strip (01 .. 04/05) */}
      <div
        role="tablist"
        aria-label="Service spotlight selector"
        className={`grid grid-cols-2 gap-2.5 sm:grid-cols-4 ${
          items.length > 4 ? "lg:grid-cols-5" : ""
        }`}
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveIndex(idx);
                setPaused(true);
              }}
              className={`btn-tactile group flex items-center justify-between gap-2 rounded-xl border p-3.5 text-left transition-all duration-300 ${
                isActive
                  ? "border-[#F2A900] bg-[#F2A900] text-[#0B2348] shadow-lg"
                  : "border-white/20 bg-[#071A35]/80 text-white backdrop-blur-md hover:border-[#F2A900]/70 hover:bg-[#0B2348]/95"
              }`}
            >
              <div>
                <span
                  className={`block font-mono text-[11px] font-bold ${
                    isActive ? "text-[#0B2348]" : "text-[#F2A900]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="mt-0.5 block text-sm font-bold leading-snug">
                  {item.shortTitle}
                </span>
              </div>
              <ArrowRight
                className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                  isActive
                    ? "text-[#0B2348] translate-x-0.5"
                    : "text-white/30 group-hover:text-[#F2A900] group-hover:translate-x-0.5"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
