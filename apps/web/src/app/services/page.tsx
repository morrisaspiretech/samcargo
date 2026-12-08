import type { Metadata } from "next";
import Link from "next/link";
import { Anchor, ArrowRight, Check, FileCheck2, Globe2, Phone, Ship, Truck } from "lucide-react";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { SERVICE_DEFINITIONS } from "@/lib/services-data";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import {
  InteractiveServiceSpotlight,
  type SpotlightServiceItem,
} from "@/components/InteractiveServiceSpotlight";

export const metadata: Metadata = {
  title: "Services — Clearing, Forwarding & Logistics",
  description:
    "Explore SAM KN CARGO services in Mombasa: customs clearance support, freight forwarding coordination, import clearance, and port-to-door logistics.",
};

const SERVICE_ICONS: Record<string, typeof FileCheck2> = {
  "customs-clearance": FileCheck2,
  "freight-forwarding": Globe2,
  "import-clearance": Anchor,
  "port-to-door-logistics": Truck,
  "export-clearance": Ship,
};

const SHORT_TITLES: Record<string, { shortTitle: string; tagline: string }> = {
  "customs-clearance": {
    shortTitle: "Customs Clearing",
    tagline: "Accurate pre-arrival documentation before lodgement.",
  },
  "freight-forwarding": {
    shortTitle: "Freight Forwarding",
    tagline: "Coordinated sea and air schedules with clear handoffs.",
  },
  "import-clearance": {
    shortTitle: "Import Clearance",
    tagline: "Structured port & CFS follow-up from arrival to gate-out.",
  },
  "port-to-door-logistics": {
    shortTitle: "Port-to-Door",
    tagline: "Aligned release and inland delivery coordination.",
  },
  "export-clearance": {
    shortTitle: "Export Support",
    tagline: "Export documentation and terminal handover checks.",
  },
};

export default async function ServicesPage() {
  const config = await fetchPublicSiteConfig();
  const activeServices = SERVICE_DEFINITIONS.filter(
    (s) => !s.requiresFlag || config[s.requiresFlag]
  );

  const spotlightItems: SpotlightServiceItem[] = activeServices.map((s) => ({
    slug: s.slug,
    serviceType: s.serviceType,
    shortTitle: SHORT_TITLES[s.slug]?.shortTitle ?? s.h1,
    h1: s.h1,
    tagline: SHORT_TITLES[s.slug]?.tagline ?? s.shortSummary,
    shortSummary: s.shortSummary,
    included: s.included,
  }));

  return (
    <>
      <PageHeroBanner
        eyebrow="Service Portfolio"
        title="Clearing, Forwarding & Logistics Services"
        description="Switch through our core services below to preview deliverables, or open a dedicated service guide for full scope, documents, and factors affecting timelines."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        actions={
          <>
            <Link
              href="/quote"
              className="btn-tactile inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
            >
              Request a Quote
            </Link>
            <a
              href={`tel:${config.phoneHref}`}
              className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
              Call {config.phoneDisplay}
            </a>
          </>
        }
      >
        <InteractiveServiceSpotlight items={spotlightItems} variant="page" />
      </PageHeroBanner>

      <section className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn grid grid-cols-1 gap-6 md:grid-cols-2">
          {activeServices.map((service) => {
            const Icon = SERVICE_ICONS[service.slug] ?? FileCheck2;
            return (
              <article
                key={service.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-xl"
              >
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2348] text-[#F2A900] transition-colors group-hover:bg-[#F2A900] group-hover:text-[#0B2348]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-[#F2F5F9] px-3 py-1 text-xs font-semibold text-[#4E5968]">
                      Mombasa, Kenya
                    </span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold text-[#0B2348]">{service.h1}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">{service.intro}</p>

                  <ul className="mt-4 space-y-2 text-sm text-[#202A36]">
                    {service.included.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#176B45]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2348] hover:text-[#D99600]"
                  >
                    View Scope &amp; Documents
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`/quote?service=${service.serviceType}`}
                    className="btn-tactile rounded-md bg-[#F2A900] px-3.5 py-2 text-xs font-bold text-[#0B2348] hover:bg-[#D99600]"
                  >
                    Quote This Service
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
