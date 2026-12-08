import type { Metadata } from "next";
import { OwnerConfirmCallout } from "@samkn/ui";
import { fetchPublicSiteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Website terms of use for SAM KN CARGO.",
};

export default async function TermsPage() {
  const config = await fetchPublicSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <article className="container-samkn max-w-3xl space-y-6 text-sm leading-relaxed text-[#202A36]">
        <header className="border-b border-[#D8E0EB] pb-5">
          <h1 className="text-3xl font-bold text-[#0B2348]">Terms of Use</h1>
          <p className="mt-2 text-xs text-[#4E5968]">
            Version 2026-12-v1 — Subject to Legal &amp; Management Review
          </p>
        </header>

        <OwnerConfirmCallout code="Legal Review Required">
          Management and legal counsel should review these website terms and separate commercial
          service terms before public launch.
        </OwnerConfirmCallout>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2348]">1. General Information Only</h2>
          <p>
            Content on the {config.companyDisplayName} website—including guides, checklists, and FAQs—is
            for general informational purposes and does not constitute formal customs, tax, or legal
            advice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2348]">2. Quotations &amp; Service Engagement</h2>
          <p>
            Submitting a quote enquiry does not establish a binding service contract or guaranteed
            clearance timeframe. Formal service execution begins only after scope verification,
            written quotation, and mutual commercial agreement.
          </p>
        </section>
      </article>
    </div>
  );
}
