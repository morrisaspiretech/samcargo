"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export interface FaqAccordionItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export function FaqAccordion({ items }: { items: FaqAccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#D8E0EB] rounded-xl border border-[#D8E0EB] bg-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="p-5">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                const next = isOpen ? null : item.id;
                setOpenId(next);
                if (next) {
                  trackEvent("faq_expand", { question: item.question.slice(0, 80) });
                }
              }}
              className="flex w-full items-start justify-between gap-4 text-left font-semibold text-[#0B2348]"
            >
              <span className="text-base leading-snug">{item.question}</span>
              <ChevronDown
                className={`mt-0.5 h-5 w-5 shrink-0 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen ? (
              <div className="mt-3 text-sm leading-relaxed text-[#202A36]">{item.answer}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
