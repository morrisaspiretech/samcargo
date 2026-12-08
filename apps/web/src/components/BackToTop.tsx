"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop({ hasWhatsApp }: { hasWhatsApp?: boolean }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 420);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8E0EB] bg-white/95 text-[#0B2348] shadow-lg backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F2A900] hover:bg-[#0B2348] hover:text-[#F2A900] active:scale-95 ${
        hasWhatsApp ? "bottom-20" : "bottom-5"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
