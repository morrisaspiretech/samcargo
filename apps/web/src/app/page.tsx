import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Globe2,
  MapPin,
  MessageCircle,
  Phone,
  Ship,
  Truck,
} from "lucide-react";
import { buildWhatsAppUrl } from "@samkn/shared";
import { fetchPublicArticles, fetchPublicSiteConfig } from "@/lib/site-config";
import { SERVICE_DEFINITIONS } from "@/lib/services-data";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CargoPreparationExplorer } from "@/components/CargoPreparationExplorer";
import {
  InteractiveServiceSpotlight,
  type SpotlightServiceItem,
} from "@/components/InteractiveServiceSpotlight";

const SERVICE_ICONS: Record<string, typeof FileCheck2> = {
  "customs-clearance": FileCheck2,
  "freight-forwarding": Globe2,
  "import-clearance": Anchor,
  "port-to-door-logistics": Truck,
  "export-clearance": Ship,
};

export default async function HomePage() {
  const [config, articles] = await Promise.all([
    fetchPublicSiteConfig(),
    fetchPublicArticles(),
  ]);

  const activeServices = SERVICE_DEFINITIONS.filter(
    (s) => !s.requiresFlag || config[s.requiresFlag]
  );

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappInternational,
    "Hello SAM KN CARGO, I would like to enquire about a shipment. Please let me know what details you need."
  );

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

  const spotlightItems: SpotlightServiceItem[] = activeServices.map((s) => ({
    slug: s.slug,
    serviceType: s.serviceType,
    shortTitle: SHORT_TITLES[s.slug]?.shortTitle ?? s.h1,
    h1: s.h1,
    tagline: SHORT_TITLES[s.slug]?.tagline ?? s.shortSummary,
    shortSummary: s.shortSummary,
    included: s.included,
  }));

  const workflowSteps = [
    {
      step: "01",
      title: "Share Shipment Details",
      desc: "Send your cargo description, origin/destination, and available documents via the quote form or phone.",
      icon: FileText,
    },
    {
      step: "02",
      title: "Pre-Arrival Review",
      desc: "Our team checks invoice and packing list consistency, applicable permits, and handling requirements.",
      icon: ClipboardCheck,
    },
    {
      step: "03",
      title: "Scope & Quotation",
      desc: "We clarify coordination scope, statutory/carrier cost structure, and any missing paperwork before proceeding.",
      icon: Anchor,
    },
    {
      step: "04",
      title: "Clearance & Handover",
      desc: "Work proceeds upon your approval through customs processing, release, and onward delivery coordination.",
      icon: Truck,
    },
  ];

  return (
    <>
      {/* 1. Full-Bleed Maritime Hero (Fixed backdrop image while content scrolls over it) */}
      <section className="relative z-0 overflow-hidden bg-[#071A35] text-white [clip-path:inset(0)]">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 motion-reduce:absolute"
        >
          <Image
            src="/images/hero-port-maritime.jpg"
            alt="Illustrative twilight maritime container port and cargo vessel"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/92 via-[#0B2348]/60 to-[#071A35]/10" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#071A35]/90 to-transparent" />
        </div>

        <div className="container-samkn relative z-10 pb-8 pt-10 sm:pb-12 sm:pt-14 lg:pt-16">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
              {config.locationLabel} • Clearing &amp; Forwarding
            </p>

            <h1 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Clearing, Forwarding and Logistics Support in Mombasa.
            </h1>

            <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-slate-200 sm:text-lg">
              Speak with SAM KN CARGO about your cargo movement and documentation requirements.
              Share your shipment details and our team can advise on the next step.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/quote"
                className="btn-tactile group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-7 py-3 text-base font-semibold text-[#0B2348] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#D99600]"
              >
                Request a Quote
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={`tel:${config.phoneHref}`}
                className="btn-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
                Call {config.phoneDisplay}
              </a>

              {config.enableWhatsApp ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#176B45] px-5 py-3 text-base font-semibold text-white shadow-md hover:bg-[#125335]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              ) : null}
            </div>
          </div>

          {/* Synchronized Interactive Service Spotlight Strip */}
          <div className="mt-10">
            <InteractiveServiceSpotlight items={spotlightItems} variant="hero" />
          </div>

          <p className="mt-3 text-right text-[11px] text-slate-300/80">
            Illustrative maritime port visual — {config.locationLabel}
          </p>
        </div>
      </section>

      {/* 2. Trust & Clarity Strip */}
      <section aria-label="Key company facts" className="relative z-10 border-t border-white/10 bg-[#0B2348] py-3.5 text-white">
        <div className="container-samkn grid grid-cols-2 gap-3 text-xs font-medium sm:text-sm lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
            <span>Based in {config.locationLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <Ship className="h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
            <span>Clearing &amp; Forwarding</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
            <span>Direct Line: {config.phoneDisplay}</span>
          </div>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
            <span>Pre-Arrival Document Checks</span>
          </div>
        </div>
      </section>

      {/* 3. Services Preview (Structured visual cards with icon headers & button CTAs) */}
      <section className="relative z-10 bg-[#F2F5F9] py-12 sm:py-16">
        <div className="container-samkn">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8E0EB] pb-6 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-1 w-8 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0B2348]">
                    What We Coordinate
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2348] sm:text-4xl">
                  Core Services &amp; Port Support
                </h2>
              </div>
              <Link
                href="/services"
                className="btn-tactile group inline-flex items-center gap-2 self-start rounded-lg border border-[#0B2348]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B2348] shadow-sm hover:border-[#0B2348] hover:bg-[#0B2348] hover:text-white sm:self-auto"
              >
                Explore All Services
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {activeServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.slug] ?? FileCheck2;
              return (
                <ScrollReveal key={service.slug} delayMs={idx * 60}>
                  <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-xl">
                    <div className="p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B2348] text-[#F2A900] shadow-sm transition-colors duration-300 group-hover:bg-[#F2A900] group-hover:text-[#0B2348]">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-[#F2F5F9] px-3 py-1 text-xs font-semibold text-[#4E5968]">
                          Mombasa Port
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0B2348]">
                        {service.h1}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
                        {service.shortSummary}
                      </p>

                      {/* Key focus pills instead of bullet-point notes */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.included.slice(0, 2).map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F5F9] px-3 py-1.5 text-xs font-medium text-[#202A36]"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#176B45]" aria-hidden="true" />
                            <span className="line-clamp-1">{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-4">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2348] hover:text-[#D99600]"
                      >
                        Scope &amp; Documents
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={`/quote?service=${service.serviceType}`}
                        className="btn-tactile inline-flex items-center justify-center rounded-md bg-[#F2A900] px-3.5 py-2 text-xs font-bold text-[#0B2348] hover:bg-[#D99600]"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Dark-Navy 4-Step Process Band (Breaks white-card monotony) */}
      <section className="relative z-10 bg-[#071A35] py-14 text-white sm:py-16">
        <div className="container-samkn">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#F2A900]">
                Clearance &amp; Forwarding Workflow
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                From First Enquiry to Port Release
              </h2>
              <p className="mt-2.5 text-base text-slate-300">
                A transparent, four-stage sequence so you always know what documents are reviewed
                and what comes next.
              </p>
            </div>
          </ScrollReveal>

          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item, idx) => (
              <ScrollReveal key={item.step} delayMs={idx * 70}>
                <li className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900]/70 hover:bg-white/[0.11]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2A900] text-[#0B2348]">
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-3xl font-extrabold tracking-tight text-white/20 transition-colors group-hover:text-[#F2A900]/50">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/quote"
              className="btn-tactile group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-6 py-3 text-sm font-bold text-[#0B2348] shadow-md hover:bg-[#D99600]"
            >
              Start With a Quote Request
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/how-it-works"
              className="btn-tactile inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              View Full Import &amp; Export Steps
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Interactive Kenya Gateways, Cargo Readiness & Customs Explorer */}
      <section className="relative z-10 bg-white py-12 sm:py-16">
        <div className="container-samkn space-y-6">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-1 w-8 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0B2348]">
                    Interactive Importer Guide
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2348] sm:text-4xl">
                  Gateways, Cargo Types &amp; Customs Readiness
                </h2>
                <p className="mt-2 max-w-[65ch] text-base text-[#4E5968]">
                  Switch tabs below to compare Kenya&apos;s cargo gateways, inspect document
                  checklists by shipment type, or review KRA iCMS and quote comparison rules.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <CargoPreparationExplorer />
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Why Work With SAM KN CARGO (Asymmetric Showcase) */}
      <section className="relative z-10 border-t border-[#D8E0EB] bg-white py-12 sm:py-16">
        <div className="container-samkn grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D8E0EB] bg-[#F2F5F9] shadow-md">
              <div className="bg-white p-4">
                <Image
                  src="/images/samkn-official-logo.jpg"
                  alt="SAM KN CARGO — Moving Cargo, Connecting Businesses: Clearing, Forwarding, Logistics"
                  width={1024}
                  height={512}
                  className="h-auto w-full rounded-xl object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B2348] px-5 py-4 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F2A900]">
                    Growing Mombasa Team
                  </p>
                  <p className="mt-0.5 text-xs text-slate-200">
                    Expanding clearing, operations &amp; documentation roles
                  </p>
                </div>
                <Link
                  href="/careers"
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-xs font-bold text-[#0B2348] hover:bg-[#F2A900]"
                >
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  Careers
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-6 lg:col-span-7">
            <ScrollReveal>
              <div className="flex items-center gap-2.5">
                <span className="h-1 w-8 rounded-full bg-[#F2A900]" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#0B2348]">
                  Built on Clarity
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2348] sm:text-4xl">
                Why Importers &amp; Businesses Work With Us
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#4E5968]">
                Practical Mombasa port coordination, early paperwork verification, and clear
                accountability on every consignment.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  icon: MapPin,
                  title: "Mombasa Port Presence",
                  body: "Local ground coordination close to port terminals, CFS yards, and shipping lines.",
                },
                {
                  icon: FileText,
                  title: "Pre-Arrival Document Checks",
                  body: "Early invoice, packing list, and B/L review to flag gaps before storage days start.",
                },
                {
                  icon: ClipboardCheck,
                  title: "Tracked Enquiry Ownership",
                  body: "Every quote receives a reference code and structured follow-through inside our CRM.",
                },
                {
                  icon: Truck,
                  title: "Single Point of Contact",
                  body: "Align customs clearing documentation with freight and inland delivery planning.",
                },
              ].map((card, idx) => (
                <ScrollReveal key={card.title} delayMs={idx * 50}>
                  <div className="h-full rounded-xl border border-[#D8E0EB] border-l-4 border-l-[#0B2348] bg-[#F8FAFC] p-5 transition-all duration-200 hover:border-l-[#F2A900] hover:bg-white hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2348] text-[#F2A900]">
                        <card.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold text-[#0B2348]">{card.title}</h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E5968]">{card.body}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Guides & Checklists */}
      <section className="relative z-10 border-t border-[#D8E0EB] bg-[#F2F5F9] py-12 sm:py-16">
        <div className="container-samkn">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8E0EB] pb-6 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-1 w-8 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0B2348]">
                    Importer Checklists
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B2348] sm:text-4xl">
                  Practical Clearing &amp; Forwarding Guides
                </h2>
              </div>
              <Link
                href="/resources"
                className="btn-tactile group inline-flex items-center gap-2 self-start rounded-lg border border-[#0B2348]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B2348] shadow-sm hover:bg-[#0B2348] hover:text-white sm:self-auto"
              >
                All Resources
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((article, idx) => (
              <ScrollReveal key={article.slug} delayMs={idx * 60}>
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-xl">
                  <div>
                    <div className="h-1.5 w-full bg-[#0B2348] transition-colors duration-300 group-hover:bg-[#F2A900]" />
                    <div className="p-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F5F9] px-3 py-1 text-[11px] font-semibold text-[#0B2348]">
                        <BookOpen className="h-3 w-3 text-[#F2A900]" aria-hidden="true" />
                        {article.reviewerName || "Practical Guide"}
                      </span>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-[#0B2348]">
                        <Link href={`/resources/${article.slug}`} className="hover:underline">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-3.5">
                    <Link
                      href={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2348] group-hover:text-[#D99600]"
                    >
                      Read Full Guide
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Final CTA Band */}
      <section className="relative z-10 bg-gradient-to-br from-[#0B2348] to-[#071A35] py-14 text-white">
        <div className="container-samkn flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Discuss your cargo requirements with SAM KN CARGO.
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-200">
              Share your shipment details online or call our Mombasa line directly to discuss
              documentation, clearing scope, and next steps.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="btn-tactile group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-6 py-3 text-base font-bold text-[#0B2348] shadow-md hover:-translate-y-0.5 hover:bg-[#D99600]"
            >
              Request a Quote
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href={`tel:${config.phoneHref}`}
              className="btn-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-base font-semibold text-white backdrop-blur-sm hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
              Call {config.phoneDisplay}
            </a>
            {config.enableWhatsApp ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#176B45] px-5 py-3 text-base font-semibold text-white hover:bg-[#125335]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
