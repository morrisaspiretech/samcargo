import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { NoticeBanner } from "@samkn/ui";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { TrackingLookupForm } from "@/components/TrackingLookupForm";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export async function generateMetadata(): Promise<Metadata> {
  const config = await fetchPublicSiteConfig();
  return {
    title: "Cargo Tracking",
    description:
      "Check shipment clearance milestones using your SAM KN CARGO reference or Bill of Lading number.",
    ...(config.enablePublicTracking ? {} : { robots: { index: false, follow: false } }),
  };
}

export default async function TrackingPage() {
  const config = await fetchPublicSiteConfig();

  return (
    <>
      <PageHeroBanner
        eyebrow="Shipment Milestones"
        title="Track Your Cargo Clearance"
        description="Look up authorised clearance milestones recorded by SAM KN CARGO operations using your shipment reference or Bill of Lading number."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Track Cargo" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn max-w-4xl space-y-8">
          {!config.enablePublicTracking ? (
            <NoticeBanner title="Shipment Status Lookup" tone="info">
              <p>
                For live updates on an active consignment handled by our Mombasa operations team,
                please call{" "}
                <a
                  href={`tel:${config.phoneHref}`}
                  className="font-semibold text-[#0B2348] underline"
                >
                  {config.phoneDisplay}
                </a>{" "}
                or send a message on our{" "}
                <Link href="/contact" className="font-semibold text-[#0B2348] underline">
                  Contact page
                </Link>
                .
              </p>
              <div className="mt-4">
                <a
                  href={`tel:${config.phoneHref}`}
                  className="btn-tactile inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0B2348] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F2A900]" aria-hidden="true" />
                  Call {config.phoneDisplay} for Shipment Updates
                </a>
              </div>
            </NoticeBanner>
          ) : (
            <TrackingLookupForm config={config} />
          )}
        </div>
      </div>
    </>
  );
}
