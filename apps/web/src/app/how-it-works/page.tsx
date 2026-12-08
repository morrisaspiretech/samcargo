import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn max-w-5xl space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-[#0B2348]">All 6 Import Clearing Stages</h2>
            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {importSteps.map((step, idx) => (
                <li key={step.title} className="card-interactive flex items-start gap-4 p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2348] text-sm font-bold text-[#F2A900]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0B2348]">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B2348]">Export Forwarding Journey</h2>
            <p className="mt-1.5 text-sm text-[#4E5968]">
              Export capability and supported commodities are confirmed on enquiry subject to active
              route scope.
            </p>
            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {exportSteps.map((step, idx) => (
                <li key={step.title} className="card-interactive flex items-start gap-4 p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F2A900] text-sm font-bold text-[#0B2348]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#0B2348]">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B2348]">
              Gateways, Cargo Types &amp; Customs Readiness
            </h2>
            <p className="mt-1.5 mb-5 text-sm text-[#4E5968]">
              Explore documents by cargo type and understand how carrier tracking differs from
              customs release.
            </p>
            <CargoPreparationExplorer />
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0B2348] p-6 text-white sm:p-8">
            <div>
              <h2 className="text-xl font-bold">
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
    </>
  );
}
