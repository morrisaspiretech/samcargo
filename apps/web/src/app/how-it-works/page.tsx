import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CargoPreparationExplorer } from "@/components/CargoPreparationExplorer";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import {
  InteractiveJourneySpotlight,
  type JourneyStage,
} from "@/components/InteractiveJourneySpotlight";

export const metadata: Metadata = {
  title: "How Clearing & Forwarding Works",
  description:
    "Step-by-step overview of import clearing and export forwarding workflows at Mombasa Port with SAM KN CARGO.",
};

export default function HowItWorksPage() {
  const importSteps: JourneyStage[] = [
    {
      title: "Pre-Arrival Document Review",
      detail:
        "Share copies of your Commercial Invoice, Packing List, and Bill of Lading or Air Waybill so our team can flag mismatches before arrival.",
      keyCheck: "Catches weight, consignee, and description discrepancies early.",
    },
    {
      title: "Scope & Cost Discussion",
      detail:
        "We outline applicable permits or certificates, clarify third-party port/carrier charges versus coordination scope, and proceed subject to approval.",
      keyCheck: "Transparent boundary between statutory levies and handling fees.",
    },
    {
      title: "Customs Entry Lodgement",
      detail:
        "Tariff (HS) classification and customs valuation inputs are prepared and lodged in KRA iCMS in line with current procedures.",
      keyCheck: "Entry data aligned to commercial documents and IDF details.",
    },
    {
      title: "Duty & Tax Settlement",
      detail:
        "Statutory customs duties, VAT, and levies assessed by KRA are confirmed and payment is coordinated through approved channels.",
      keyCheck: "Assessed statutory amounts communicated promptly for payment.",
    },
    {
      title: "Verification & Port Release",
      detail:
        "If customs or partner agencies select the consignment for document check, scanning, or physical inspection, coordination continues through release.",
      keyCheck: "Active follow-up at Mombasa Port or appointed CFS yard.",
    },
    {
      title: "Delivery Order & Handover",
      detail:
        "Shipping line release and port/CFS charges are cleared, and collection or inland transport to your destination is coordinated.",
      keyCheck: "Clean gate-out handover and empty container return planning.",
    },
  ];

  const exportSteps = [
    {
      title: "Export Document Verification",
      detail: "Confirm commercial invoice, packing list, and required origin or sector permits.",
    },
    {
      title: "Carrier Space Booking",
      detail: "Coordinate sea container or air freight booking aligned to your cargo ready date.",
    },
    {
      title: "Export Clearance & Terminal Loading",
      detail: "Complete export entry formalities and terminal handover prior to carrier cut-off.",
    },
    {
      title: "Bill of Lading / Air Waybill Issuance",
      detail: "Verify transport document details against commercial documents for clean issuance.",
    },
  ];

  return (
    <>
      <PageHeroBanner
        eyebrow="Customer Journey"
        title="How Clearing & Forwarding Works"
        description="Explore each stage of the Mombasa import clearing sequence below—from pre-arrival checks to port gate-out."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How It Works" }]}
      >
        <InteractiveJourneySpotlight stages={importSteps} />
      </PageHeroBanner>

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-16">
        <div className="container-samkn max-w-5xl space-y-14">
          <section>
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8E0EB] pb-5 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2348]">
                  <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Import Sequence
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#0B2348] sm:text-3xl">
                  All 6 Import Clearing Stages
                </h2>
              </div>
              <Link
                href="/quote?service=IMPORT_CLEARANCE"
                className="btn-tactile inline-flex items-center gap-1.5 self-start rounded-lg bg-[#0B2348] px-4 py-2 text-xs font-bold text-white hover:bg-[#F2A900] hover:text-[#0B2348] sm:self-auto"
              >
                Start Import Enquiry
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <ol className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {importSteps.map((step, idx) => (
                <li
                  key={step.title}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2A900] hover:shadow-lg"
                >
                  <div>
                    <div className="h-1 w-full bg-[#0B2348]/10 transition-colors group-hover:bg-[#F2A900]" />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F5F9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F2A900]"
                            aria-hidden="true"
                          />
                          Stage 0{idx + 1}
                        </span>
                        <span className="font-mono text-2xl font-extrabold text-[#0B2348]/15 transition-colors group-hover:text-[#F2A900]">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-bold text-[#0B2348]">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">{step.detail}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-3 text-xs font-medium text-[#176B45]">
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{step.keyCheck}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8E0EB] pb-5 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2348]">
                  <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Export Sequence
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#0B2348] sm:text-3xl">
                  Export Forwarding Journey
                </h2>
                <p className="mt-1 text-sm text-[#4E5968]">
                  Export capability and supported commodities are confirmed on enquiry subject to
                  active route scope.
                </p>
              </div>
              <Link
                href="/quote?service=EXPORT_CLEARANCE"
                className="btn-tactile inline-flex items-center gap-1.5 self-start rounded-lg border border-[#0B2348]/20 bg-white px-4 py-2 text-xs font-bold text-[#0B2348] hover:border-[#0B2348] hover:bg-[#0B2348] hover:text-white sm:self-auto"
              >
                Request Export Scope
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <ol className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {exportSteps.map((step, idx) => (
                <li
                  key={step.title}
                  className="group overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2A900] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF7E0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                      Export 0{idx + 1}
                    </span>
                    <span className="font-mono text-xl font-extrabold text-[#0B2348]/15 transition-colors group-hover:text-[#F2A900]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B2348]">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <div className="mb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2348]">
                <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
                Gateways &amp; Checklists
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#0B2348] sm:text-3xl">
                Gateways, Cargo Types &amp; Customs Readiness
              </h2>
              <p className="mt-1 text-sm text-[#4E5968]">
                Explore documents by cargo type and understand how carrier tracking differs from
                customs release.
              </p>
            </div>
            <CargoPreparationExplorer />
          </section>

          <div className="relative overflow-hidden rounded-2xl bg-[#071A35] text-white shadow-lg">
            <div aria-hidden="true" className="absolute inset-0">
              <Image
                src="/images/hero-port-maritime.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/95 via-[#0B2348]/85 to-[#071A35]/75" />
            </div>
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-6 p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Pre-Arrival Assessment
                </span>
                <h2 className="mt-3 text-xl font-bold">
                  Share your shipment details for an initial review
                </h2>
                <p className="mt-1 text-sm text-slate-200">
                  Start a quote request without needing every document ready upfront.
                </p>
              </div>
              <Link
                href="/quote"
                className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
