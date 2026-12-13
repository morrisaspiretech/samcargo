import React, { Suspense } from "react";
import type { Metadata } from "next";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { QuoteFormClient } from "@/components/QuoteFormClient";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a clearing, freight forwarding, or logistics quotation from SAM KN CARGO in Mombasa, Kenya.",
};

export default async function QuotePage() {
  const config = await fetchPublicSiteConfig();

  return (
    <>
      <PageHeroBanner
        eyebrow="Quote Enquiry"
        title="Request a Clearing or Forwarding Quote"
        description="Share what you know about your shipment today. You do not need every document ready before starting a conversation with our Mombasa team."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-10 sm:py-12">
        <div className="container-samkn">
          <Suspense
            fallback={
              <div className="rounded-xl border border-[#D8E0EB] bg-white p-8 text-sm text-[#4E5968]">
                Loading quote form...
              </div>
            }
          >
            <QuoteFormClient config={config} />
          </Suspense>
        </div>
      </div>
    </>
  );
}
