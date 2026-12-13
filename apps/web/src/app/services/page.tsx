import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Anchor, ArrowRight, FileCheck2, Globe2, Phone, Ship, Truck } from "lucide-react";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { SERVICE_DEFINITIONS } from "@/lib/services-data";
import { SERVICE_MEDIA } from "@/lib/visuals";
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

      <section className="relative z-10 bg-[#F2F5F9] py-12 sm:py-16">
        <div className="container-samkn grid grid-cols-1 gap-6 md:grid-cols-2">
          {activeServices.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.slug] ?? FileCheck2;
            const media = SERVICE_MEDIA[service.slug] ?? {
              image: "/images/gateway-kilindini-port.jpg",
              alt: service.h1,
              badge: "Mombasa, Kenya",
            };
            const isFeatureWide =
              activeServices.length % 2 === 1 && idx === activeServices.length - 1;

            return (
              <article
                key={service.slug}
                className={`group flex overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-xl ${
                  isFeatureWide
                    ? "flex-col md:col-span-2 lg:flex-row"
                    : "flex-col justify-between"
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#071A35] ${
                    isFeatureWide ? "h-56 w-full lg:h-auto lg:w-[42%] shrink-0" : "h-52 w-full"
                  }`}
                >
                  <Image
                    src={media.image}
                    alt={media.alt}
                    fill
                    sizes={
                      isFeatureWide
                        ? "(max-width: 1024px) 100vw, 42vw"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                      media.imagePosition ?? "object-center"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/90 via-[#071A35]/35 to-transparent" />
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#071A35]/65 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                      {media.badge}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#071A35]/70 text-[#F2A900] backdrop-blur-md">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-5 right-5">
                    <h2 className="text-xl font-bold text-white drop-shadow-sm">{service.h1}</h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="p-6 sm:p-7">
                    <p className="text-sm leading-relaxed text-[#4E5968]">{service.intro}</p>

                    <ul className="mt-5 divide-y divide-[#EEF2F7] border-t border-[#EEF2F7] text-sm text-[#202A36]">
                      {service.included.slice(0, 3).map((item, itemIdx) => (
                        <li key={item} className="flex items-baseline gap-3 py-2.5 text-xs leading-relaxed">
                          <span className="font-mono text-[11px] font-bold text-[#F2A900]">
                            0{itemIdx + 1}
                          </span>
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
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#F2A900] px-4 py-2 text-xs font-bold text-[#0B2348] hover:bg-[#D99600]"
                    >
                      Quote This Service
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
