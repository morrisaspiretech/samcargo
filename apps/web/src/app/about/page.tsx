import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "About SAM KN CARGO",
  description:
    "Learn about SAM KN CARGO in Mombasa, Kenya — our clearing, forwarding, and logistics focus, values, and growing team.",
};

export default async function AboutPage() {
  const config = await fetchPublicSiteConfig();

  const commitments = [
    {
      step: "01",
      tag: "Pre-Arrival Review",
      title: "Pre-Arrival Accuracy",
      desc: "Checking commercial invoices, packing lists, and transport documents before submission rather than reacting after storage charges accrue.",
      ctaLabel: "Document Preparation Guide",
      ctaHref: "/resources/what-to-prepare-before-requesting-a-clearing-quote",
    },
    {
      step: "02",
      tag: "Accountability",
      title: "Clear Communication",
      desc: "Giving clients honest updates on documentation status, regulatory inspections, and what inputs are needed next.",
      ctaLabel: "See How Workflow Runs",
      ctaHref: "/how-it-works",
    },
    {
      step: "03",
      tag: "Compliance First",
      title: "Regulatory Honesty",
      desc: "Explaining clearly what SAM KN CARGO coordinates versus what depends on Kenya Revenue Authority (KRA), port operators, and shipping lines.",
      ctaLabel: "Customs Stages Explained",
      ctaHref: "/resources/understanding-customs-clearance-stages-kenya",
    },
    {
      step: "04",
      tag: "Mombasa Operations",
      title: "Mombasa Ground Presence",
      desc: "Operating close to the Port of Mombasa, Container Freight Stations, and shipping line offices to resolve queries promptly.",
      ctaLabel: "Contact Our Mombasa Desk",
      ctaHref: "/contact",
    },
  ];

  return (
    <>
      <PageHeroBanner
        eyebrow="About SAM KN CARGO"
        title="Clearing, Forwarding & Logistics Support Based in Mombasa"
        description={`Focused on helping importers, traders, and businesses move cargo through ${config.locationLabel} with accurate documentation, clear communication, and reliable coordination.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-16">
        <div className="container-samkn max-w-5xl space-y-14">
          {/* Editorial Photo-Backed Bento Showcase */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Photo-backed Commitment Card */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#071A35] text-white shadow-lg lg:col-span-7">
              <div aria-hidden="true" className="absolute inset-0">
                <Image
                  src="/images/operations-customs-team.jpg"
                  alt="Mombasa customs and clearing specialists reviewing cargo documentation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-[50%_20%] opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A35] via-[#071A35]/85 to-[#071A35]/45" />
              </div>

              <div className="relative z-10 p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Our Commitment • Mombasa
                </span>

                <h2 className="mt-5 text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Transparent clearing and forwarding coordination built around early paperwork clarity.
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  We help importers and commercial shippers reduce avoidable port and CFS delays by
                  aligning commercial documents, permits, and delivery instructions early.
                </p>

                {config.legalEntityName ? (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-slate-300">
                    <ShieldCheck className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
                    Registered Legal Entity: {config.legalEntityName}
                  </p>
                ) : null}
              </div>

              <div className="relative z-10 flex flex-wrap gap-3 border-t border-white/15 bg-white/5 px-6 py-4 backdrop-blur-md sm:px-8">
                <Link
                  href="/quote"
                  className="btn-tactile group inline-flex items-center gap-2 rounded-lg bg-[#F2A900] px-5 py-2.5 text-xs font-bold text-[#0B2348] hover:bg-[#D99600]"
                >
                  Request a Quote
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={`tel:${config.phoneHref}`}
                  className="btn-tactile inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F2A900]" aria-hidden="true" />
                  Call {config.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Right: Photo-Header Growing Mombasa Team Card */}
            <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:border-[#F2A900] hover:shadow-xl lg:col-span-5">
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-[#071A35]">
                  <Image
                    src="/images/gateway-kilindini-port.jpg"
                    alt="Kilindini container port cranes in Mombasa"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/85 via-[#071A35]/25 to-transparent" />
                  <div className="absolute left-4 top-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#071A35]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                      Careers in Mombasa
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold text-[#0B2348]">Growing Mombasa Team</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
                    Expanding across customs clearance, port operations, documentation review,
                    accounts, and client service roles in Mombasa.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-4">
                <Link
                  href="/careers"
                  className="btn-tactile group/btn inline-flex w-full items-center justify-between rounded-lg bg-[#0B2348] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#F2A900] hover:text-[#0B2348]"
                >
                  <span>View Open Positions (6 Roles)</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </section>

          {/* Numbered Editorial Commitments Section */}
          <section>
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8E0EB] pb-5 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2348]">
                  <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Operating Principles
                </span>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0B2348] sm:text-3xl">
                  Behaviours We Commit To
                </h2>
              </div>
              <Link
                href="/services"
                className="btn-tactile group inline-flex items-center gap-1.5 self-start text-sm font-bold text-[#0B2348] hover:text-[#D99600] sm:self-auto"
              >
                Explore Services
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {commitments.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-lg"
                >
                  <div>
                    <div className="h-1 w-full bg-[#0B2348]/10 transition-colors duration-300 group-hover:bg-[#F2A900]" />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F5F9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                          {item.tag}
                        </span>
                        <span className="font-mono text-2xl font-extrabold text-[#0B2348]/15 transition-colors group-hover:text-[#F2A900]">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-bold text-[#0B2348]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">{item.desc}</p>
                    </div>
                  </div>

                  <div className="border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-3.5">
                    <Link
                      href={item.ctaHref}
                      className="group/link inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2348] hover:text-[#D99600]"
                    >
                      {item.ctaLabel}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Photo-Backed Bottom CTA Strip */}
          <div className="relative overflow-hidden rounded-2xl bg-[#071A35] text-white shadow-lg">
            <div aria-hidden="true" className="absolute inset-0">
              <Image
                src="/images/hero-port-maritime.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/95 via-[#0B2348]/85 to-[#071A35]/75" />
            </div>
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-6 p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Mombasa Desk Ready
                </span>
                <h2 className="mt-3 text-xl font-bold sm:text-2xl">
                  Ready to discuss a shipment?
                </h2>
                <p className="mt-1 text-sm text-slate-200">
                  Share your shipment details or call us directly on {config.phoneDisplay}.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/quote"
                  className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${config.phoneHref}`}
                  className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
                  Call {config.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
