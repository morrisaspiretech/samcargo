"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import type { SiteSettingsPublic } from "@samkn/contracts";
import { buildWhatsAppUrl } from "@samkn/shared";
import { trackEvent } from "@/lib/analytics";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteFooter({ config }: { config: SiteSettingsPublic }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappInternational,
    "Hello SAM KN CARGO, I would like to enquire about a shipment. Please let me know what details you need."
  );

  return (
    <footer className="bg-[#071A35] text-slate-200">
      <div className="container-samkn py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {config.tagline}. Clearing, freight forwarding, and logistics coordination in{" "}
              {config.locationLabel}.
            </p>
            {config.legalEntityName ? (
              <p className="mt-2 text-xs text-slate-400">
                Registered entity: {config.legalEntityName}
              </p>
            ) : null}
          </div>

          {/* Services */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="hover:text-[#F2A900]">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link href="/services/customs-clearance" className="hover:text-[#F2A900]">
                  Customs Clearance
                </Link>
              </li>
              <li>
                <Link href="/services/freight-forwarding" className="hover:text-[#F2A900]">
                  Freight Forwarding
                </Link>
              </li>
              <li>
                <Link href="/services/import-clearance" className="hover:text-[#F2A900]">
                  Import Clearance
                </Link>
              </li>
              <li>
                <Link href="/services/port-to-door-logistics" className="hover:text-[#F2A900]">
                  Port-to-Door Logistics
                </Link>
              </li>
              {config.enableExportPage ? (
                <li>
                  <Link href="/services/export-clearance" className="hover:text-[#F2A900]">
                    Export Support
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          {/* Company & Guides */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Information
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/how-it-works" className="hover:text-[#F2A900]">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[#F2A900]">
                  Resources &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#F2A900]">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F2A900]">
                  About SAM KN CARGO
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#F2A900]">
                  Careers
                </Link>
              </li>
              {config.enablePublicTracking ? (
                <li>
                  <Link href="/tracking" className="hover:text-[#F2A900]">
                    Track Shipment
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                <span>{config.officeAddress || config.locationLabel}</span>
              </li>
              <li>
                <a
                  href={`tel:${config.phoneHref}`}
                  onClick={() => trackEvent("phone_click", { location: "footer" })}
                  className="inline-flex items-center gap-2.5 font-semibold text-white hover:text-[#F2A900]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                  <span>{config.phoneDisplay}</span>
                </a>
              </li>
              {config.enableWhatsApp ? (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                    className="inline-flex items-center gap-2.5 hover:text-[#F2A900]"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-[#F2A900]"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </li>
              ) : null}
              {config.emailAddress ? (
                <li>
                  <a
                    href={`mailto:${config.emailAddress}`}
                    onClick={() => trackEvent("email_click", { location: "footer" })}
                    className="inline-flex items-center gap-2.5 hover:text-[#F2A900]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                    <span>{config.emailAddress}</span>
                  </a>
                </li>
              ) : null}
              {config.officeHours ? (
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                  <span>{config.officeHours}</span>
                </li>
              ) : null}
            </ul>

            <div className="mt-5">
              <Link
                href="/quote"
                className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#F2A900] px-4 py-2 text-sm font-semibold text-[#0B2348] hover:bg-[#D99600]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-700/70 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getUTCFullYear()} {config.companyDisplayName}. {config.locationLabel}.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
            <Link href="/cookies" className="hover:text-white">
              Cookie Information
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
