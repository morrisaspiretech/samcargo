"use client";

import React, { useState } from "react";
import {
  TRACKING_STAGE_LABELS,
  TRACKING_STAGES,
  type SiteSettingsPublic,
  type TrackingStage,
} from "@samkn/contracts";
import { formatNairobiDateTime } from "@samkn/shared";
import { CheckCircle2, Clock, Phone, Search, AlertCircle } from "lucide-react";
import { apiUrl } from "@/lib/api-url";

interface TrackingLookupResponse {
  referenceNumber: string;
  billOfLading: string | null;
  currentStatus: TrackingStage;
  statusHistory: Array<{
    status: TrackingStage;
    note: string;
    timestamp: string;
    updatedBy: string;
  }>;
  notes: string;
  lastUpdatedAt: string;
}

export function TrackingLookupForm({ config }: { config: SiteSettingsPublic }) {
  const [referenceNumber, setReferenceNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingLookupResponse | null>(null);

  async function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    if (referenceNumber.trim().length < 3) {
      setError("Please enter a valid shipment reference or Bill of Lading number.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(apiUrl("/api/v1/tracking/lookup"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referenceNumber: referenceNumber.trim() }),
      });

      const body = (await res.json().catch(() => ({}))) as TrackingLookupResponse & { error?: string };
      if (!res.ok) {
        const fallbackNote =
          res.status === 404 || res.status === 405
            ? `Live shipment lookup requires our backend API service. Please call ${config.phoneDisplay} with your B/L or reference number.`
            : "No matching shipment record was found.";
        setError(body.error ?? fallbackNote);
        return;
      }
      setResult(body);
    } catch {
      setError("Unable to check shipment status right now. Please call us directly.");
    } finally {
      setLoading(false);
    }
  }

  const currentStageIndex = result
    ? TRACKING_STAGES.indexOf(result.currentStatus)
    : -1;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleLookup}
        className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm"
      >
        <label htmlFor="tracking-ref" className="block text-sm font-semibold text-[#0B2348]">
          Shipment Reference or Bill of Lading Number
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="tracking-ref"
            type="text"
            value={referenceNumber}
            onChange={(e) => setReferenceNumber(e.target.value)}
            placeholder="Enter your SAM KN reference or B/L number"
            className="flex-1 rounded-md border border-[#B9C5D6] px-4 py-2.5 text-base text-[#202A36] focus:border-[#0B2348] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#F2A900] px-6 py-2.5 text-sm font-semibold text-[#0B2348] hover:bg-[#D99600] disabled:opacity-60"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            {loading ? "Checking..." : "Check Status"}
          </button>
        </div>

        {error ? (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-md border border-[#FECDCA] bg-[#FEF3F2] p-3 text-sm text-[#8A1C13]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}
      </form>

      {result ? (
        <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8E0EB] pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                Reference Number
              </p>
              <p className="font-mono text-lg font-bold text-[#0B2348]">
                {result.referenceNumber}
              </p>
              {result.billOfLading ? (
                <p className="text-xs text-[#4E5968]">B/L: {result.billOfLading}</p>
              ) : null}
            </div>
            <div className="text-right">
              <span className="inline-flex items-center rounded-full bg-[#ECFDF3] px-3 py-1 text-xs font-semibold text-[#176B45]">
                {TRACKING_STAGE_LABELS[result.currentStatus]}
              </span>
              <p className="mt-1 text-xs text-[#4E5968]">
                Updated: {formatNairobiDateTime(result.lastUpdatedAt)} EAT
              </p>
            </div>
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {TRACKING_STAGES.map((stage, idx) => {
              const reached = idx <= currentStageIndex;
              return (
                <li
                  key={stage}
                  className={`rounded-lg border p-3 text-xs ${
                    reached
                      ? "border-[#176B45] bg-[#ECFDF3] text-[#125335]"
                      : "border-[#D8E0EB] bg-[#F2F5F9] text-[#4E5968]"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-semibold">
                    {reached ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{TRACKING_STAGE_LABELS[stage]}</span>
                  </div>
                </li>
              );
            })}
          </ol>

          {result.notes ? (
            <div className="mt-5 rounded-md bg-[#F2F5F9] p-4 text-sm text-[#202A36]">
              <strong className="text-[#0B2348]">Latest Operations Note:</strong> {result.notes}
            </div>
          ) : null}

          <p className="mt-4 text-sm text-[#4E5968]">
            For more details, call{" "}
            <a
              href={`tel:${config.phoneHref}`}
              className="inline-flex items-center gap-1 font-semibold text-[#0B2348] underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {config.phoneDisplay}
            </a>
            .
          </p>
        </div>
      ) : null}
    </div>
  );
}
