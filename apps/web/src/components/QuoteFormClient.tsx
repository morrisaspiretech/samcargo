"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import {
  CARGO_TYPES,
  SERVICE_TYPES,
  TRANSPORT_MODES,
  type CargoType,
  type ServiceType,
  type SiteSettingsPublic,
  type TransportMode,
} from "@samkn/contracts";
import { QuoteForm } from "@/components/QuoteForm";

export function QuoteFormClient({ config }: { config: SiteSettingsPublic }) {
  const searchParams = useSearchParams();

  const requestedService = searchParams.get("service") as ServiceType | null;
  const validService =
    requestedService && SERVICE_TYPES.includes(requestedService) ? requestedService : undefined;

  const requestedCargo = searchParams.get("cargo") as CargoType | null;
  const validCargo =
    requestedCargo && CARGO_TYPES.includes(requestedCargo) ? requestedCargo : undefined;

  const requestedMode = searchParams.get("mode") as TransportMode | null;
  const validMode =
    requestedMode && TRANSPORT_MODES.includes(requestedMode) ? requestedMode : undefined;

  return (
    <QuoteForm
      config={config}
      defaultService={validService}
      defaultCargo={validCargo}
      defaultMode={validMode}
    />
  );
}
