import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { buildBreadcrumbJsonLd, buildServiceJsonLd } from "@samkn/seo";
import { fetchPublicSiteConfig, SITE_URL } from "@/lib/site-config";
import { getServiceBySlug, SERVICE_DEFINITIONS } from "@/lib/services-data";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seoTitle.replace(" | SAM KN CARGO", ""),
    description: service.seoDescription,
  };
}

export function generateStaticParams() {
  return SERVICE_DEFINITIONS.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const config = await fetchPublicSiteConfig();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(SITE_URL, [
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.h1, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={buildServiceJsonLd({
          siteUrl: SITE_URL,
          path: `/services/${service.slug}`,
          name: service.h1,
          description: service.seoDescription,
          providerName: config.companyDisplayName,
        })}
      />

      {/* Navy Maritime Hero Banner */}
      <PageHeroBanner
        eyebrow="Mombasa Service Guide"
        title={service.h1}
        description={service.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.h1 },
        ]}
        actions={
          <>
            <Link
              href={`/quote?service=${service.serviceType}`}
              className="btn-tactile group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
            >
              Request a Quote for This Service
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href={`tel:${config.phoneHref}`}
              className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
              Call {config.phoneDisplay}
            </a>
          </>
        }
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn max-w-5xl space-y-10">
          {/* Who It Helps */}
          <section className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-[#F2F5F9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
              Client Fit
            </span>
            <h2 className="mt-3 text-xl font-bold text-[#0B2348]">Who This Service Helps</h2>
            <ol className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {service.whoItHelps.map((item, idx) => (
                <li
                  key={item}
                  className="flex flex-col justify-between rounded-xl border border-[#E6ECF4] bg-[#F8FAFC] p-5 text-sm leading-relaxed text-[#202A36]"
                >
                  <span className="font-mono text-xs font-bold text-[#F2A900]">0{idx + 1}</span>
                  <p className="mt-2">{item}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Scope & Boundaries */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-[#F2F5F9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                Included Scope
              </span>
              <h2 className="mt-3 text-xl font-bold text-[#0B2348]">What Is Included</h2>
              <ol className="mt-4 divide-y divide-[#EEF2F7] border-t border-[#EEF2F7] text-sm leading-relaxed text-[#202A36]">
                {service.included.map((item, idx) => (
                  <li key={item} className="flex items-baseline gap-3 py-3">
                    <span className="font-mono text-xs font-bold text-[#F2A900]">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#071A35] p-6 text-white shadow-sm">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Statutory Boundaries
                </span>
                <h2 className="mt-3 text-xl font-bold text-white">
                  Scope Boundaries &amp; Third Parties
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">
                  {service.exclusionsAndThirdParties}
                </p>
              </div>
              <div className="mt-6 border-t border-white/15 pt-4">
                <Link
                  href={`/quote?service=${service.serviceType}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F2A900] hover:underline"
                >
                  Confirm Scope For Your Cargo
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>

          {/* Step-by-Step Process */}
          <section>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
              Execution Sequence
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#0B2348]">Step-by-Step Process</h2>
            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.processSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="group overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2A900] hover:shadow-lg"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F5F9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                    Step 0{i + 1}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0B2348]">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Information Needed & Documents */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#0B2348]">Information Needed for a Quote</h2>
              <ol className="mt-4 divide-y divide-[#EEF2F7] border-t border-[#EEF2F7] text-sm text-[#202A36]">
                {service.informationNeeded.map((item, idx) => (
                  <li key={item} className="flex items-baseline gap-3 py-2.5">
                    <span className="font-mono text-xs font-bold text-[#F2A900]">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#0B2348]">Commonly Requested Documents</h2>
              <p className="mt-1 text-xs text-[#4E5968]">
                General guidance only; exact documents vary by commodity, regime, and current
                rules.
              </p>
              <ol className="mt-4 divide-y divide-[#EEF2F7] border-t border-[#EEF2F7] text-sm text-[#202A36]">
                {service.documentsUsuallyRequested.map((doc, idx) => (
                  <li key={doc} className="flex items-baseline gap-3 py-2.5 font-medium">
                    <span className="font-mono text-xs font-bold text-[#0B2348]/40">
                      0{idx + 1}
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Factors Affecting Cost & Time */}
          <section className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-lg font-bold text-[#0B2348]">What Affects Cost &amp; Timeframes</h2>
            <ol className="mt-4 grid grid-cols-1 gap-x-8 divide-y divide-[#EEF2F7] border-y border-[#EEF2F7] sm:grid-cols-2">
              {service.factorsAffectingCostTime.map((factor, idx) => (
                <li
                  key={factor}
                  className="flex items-baseline gap-3 py-3 text-sm text-[#202A36]"
                >
                  <span className="font-mono text-xs font-bold text-[#F2A900]">0{idx + 1}</span>
                  <span>{factor}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Service FAQ */}
          <section>
            <h2 className="mb-4 text-2xl font-bold text-[#0B2348]">Frequently Asked Questions</h2>
            <FaqAccordion
              items={service.faqs.map((f, idx) => ({
                id: `${service.slug}-faq-${idx}`,
                question: f.question,
                answer: f.answer,
              }))}
            />
          </section>

          {/* Related Guide + CTA */}
          <section className="flex flex-col justify-between gap-6 rounded-2xl bg-[#0B2348] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#F2A900]">
                Recommended Guide
              </p>
              <Link
                href={`/resources/${service.relatedGuideSlug}`}
                className="mt-1 block text-lg font-bold hover:underline"
              >
                {service.relatedGuideTitle} →
              </Link>
            </div>
            <Link
              href={`/quote?service=${service.serviceType}`}
              className="btn-tactile inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
            >
              Request a Quote
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
