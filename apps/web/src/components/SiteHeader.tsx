"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X, ChevronDown, MessageCircle } from "lucide-react";
import type { SiteSettingsPublic } from "@samkn/contracts";
import { buildWhatsAppUrl } from "@samkn/shared";
import { trackEvent } from "@/lib/analytics";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteHeader({ config }: { config: SiteSettingsPublic }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Track scroll for compact frosted-glass elevation
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappInternational,
    "Hello SAM KN CARGO, I would like to enquire about a shipment. Please let me know what details you need."
  );

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/how-it-works", label: "How It Works" },
    ...(config.enablePublicTracking ? [{ href: "/tracking", label: "Track Cargo" }] : []),
    { href: "/resources", label: "Resources" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
  ];

  const serviceLinks = [
    { href: "/services", label: "All Services" },
    { href: "/services/customs-clearance", label: "Customs Clearance" },
    { href: "/services/freight-forwarding", label: "Freight Forwarding" },
    { href: "/services/import-clearance", label: "Import Clearance" },
    { href: "/services/port-to-door-logistics", label: "Port-to-Door Logistics" },
    ...(config.enableExportPage
      ? [{ href: "/services/export-clearance", label: "Export Support" }]
      : []),
  ];

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? "border-[#D8E0EB]/80 bg-white/95 shadow-md backdrop-blur-md"
          : "border-[#D8E0EB] bg-white"
      }`}
    >
      {/* Top utility strip */}
      <div className="bg-[#0B2348] text-xs text-white">
        <div className="container-samkn flex flex-wrap items-center justify-between gap-2 py-2">
          <span className="font-medium text-slate-200">
            {config.locationLabel} • Clearing, Forwarding &amp; Logistics
          </span>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${config.phoneHref}`}
              onClick={() => trackEvent("phone_click", { location: "header_utility" })}
              className="btn-tactile inline-flex items-center gap-1.5 font-semibold text-[#F2A900] hover:underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call {config.phoneDisplay}
            </a>
            {config.emailAddress ? (
              <a
                href={`mailto:${config.emailAddress}`}
                onClick={() => trackEvent("email_click", { location: "header_utility" })}
                className="hidden sm:inline hover:underline"
              >
                {config.emailAddress}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`container-samkn flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <Link
          href="/"
          aria-label="SAM KN CARGO Home"
          className="btn-tactile shrink-0 rounded-md focus-visible:outline-offset-4"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
              pathname === "/"
                ? "bg-[#F2F5F9] font-semibold text-[#0B2348]"
                : "text-[#202A36] hover:bg-[#F2F5F9] hover:text-[#0B2348]"
            }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
              pathname === "/about"
                ? "bg-[#F2F5F9] font-semibold text-[#0B2348]"
                : "text-[#202A36] hover:bg-[#F2F5F9] hover:text-[#0B2348]"
            }`}
          >
            About
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                pathname.startsWith("/services")
                  ? "bg-[#F2F5F9] font-semibold text-[#0B2348]"
                  : "text-[#202A36] hover:bg-[#F2F5F9] hover:text-[#0B2348]"
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-[#F2A900]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen ? (
              <div className="absolute left-0 top-full z-50 w-64 rounded-xl border border-[#D8E0EB] bg-white p-2 shadow-xl">
                {serviceLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      pathname === item.href
                        ? "bg-[#F2F5F9] font-semibold text-[#0B2348]"
                        : "text-[#202A36] hover:bg-[#F2F5F9] hover:text-[#0B2348]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {navLinks
            .filter((l) => l.href !== "/" && l.href !== "/about")
            .map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  pathname.startsWith(link.href)
                    ? "bg-[#F2F5F9] font-semibold text-[#0B2348]"
                    : "text-[#202A36] hover:bg-[#F2F5F9] hover:text-[#0B2348]"
                }`}
              >
                {link.label}
              </Link>
            ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {config.enableWhatsApp ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              onClick={() => trackEvent("whatsapp_click", { location: "header" })}
              className="btn-tactile hidden h-10 w-10 items-center justify-center rounded-md border border-[#D8E0EB] text-[#176B45] hover:bg-[#ECFDF3] sm:inline-flex"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          ) : null}

          <Link
            href="/quote"
            className="btn-tactile inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#F2A900] px-4 py-2 text-sm font-semibold text-[#0B2348] shadow-sm hover:-translate-y-0.5 hover:bg-[#D99600] hover:shadow-md"
          >
            Request a Quote
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D8E0EB] text-[#0B2348] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#D8E0EB] bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-base font-medium text-[#202A36] hover:bg-[#F2F5F9]"
              >
                {link.label}
              </Link>
            ))}

            <div className="my-1 rounded-lg bg-[#F2F5F9] p-2">
              <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                Services
              </div>
              {serviceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-md px-2 py-2 text-sm font-medium text-[#0B2348] hover:bg-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-base font-medium text-[#202A36] hover:bg-[#F2F5F9]"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#D8E0EB] pt-3 sm:grid-cols-2">
              <a
                href={`tel:${config.phoneHref}`}
                onClick={() => trackEvent("phone_click", { location: "mobile_menu" })}
                className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0B2348] px-4 py-2 text-sm font-semibold text-[#0B2348]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {config.phoneDisplay}
              </a>
              <Link
                href="/quote"
                className="btn-tactile inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#F2A900] px-4 py-2 text-sm font-semibold text-[#0B2348]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
