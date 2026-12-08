import type { Metadata } from "next";
import {
  CARGO_TYPES,
  SERVICE_TYPES,
  TRANSPORT_MODES,
  type CargoType,
  type ServiceType,
  type TransportMode,
} from "@samkn/contracts";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { QuoteForm } from "@/components/QuoteForm";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a clearing, freight forwarding, or logistics quotation from SAM KN CARGO in Mombasa, Kenya.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; cargo?: string; mode?: string }>;
}) {
  const [config, resolvedParams] = await Promise.all([
    fetchPublicSiteConfig(),
    searchParams,
  ]);

  const requestedService = resolvedParams.service as ServiceType | undefined;
  const validService =
    requestedService && SERVICE_TYPES.includes(requestedService) ? requestedService : undefined;

  const requestedCargo = resolvedParams.cargo as CargoType | undefined;
  const validCargo =
    requestedCargo && CARGO_TYPES.includes(requestedCargo) ? requestedCargo : undefined;

  const requestedMode = resolvedParams.mode as TransportMode | undefined;
  const validMode =
    requestedMode && TRANSPORT_MODES.includes(requestedMode) ? requestedMode : undefined;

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
          <QuoteForm
            config={config}
            defaultService={validService}
            defaultCargo={validCargo}
            defaultMode={validMode}
          />
        </div>
      </div>
    </>
  );
}
