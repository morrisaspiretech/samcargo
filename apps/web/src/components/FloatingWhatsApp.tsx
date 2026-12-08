"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import type { SiteSettingsPublic } from "@samkn/contracts";
import { buildWhatsAppUrl } from "@samkn/shared";
import { trackEvent } from "@/lib/analytics";

/**
 * Floating WhatsApp action button (v2.0 Section 6.2), strictly gated by
 * config.enableWhatsApp (v1.0 Section 8.3 & OC-07) so unconfirmed numbers are not advertised.
 */
export function FloatingWhatsApp({ config }: { config: SiteSettingsPublic }) {
  const pathname = usePathname();
  if (!config.enableWhatsApp || pathname.startsWith("/admin")) {
    return null;
  }

  const href = buildWhatsAppUrl(
    config.whatsappInternational,
    "Hello SAM KN CARGO, I would like to enquire about a shipment. Please let me know what details you need."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SAM KN CARGO on WhatsApp"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      className="fixed bottom-4 right-4 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#176B45] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#125335]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
