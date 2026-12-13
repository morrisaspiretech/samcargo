"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import {
  TRACKING_STAGE_LABELS,
  TRACKING_STAGES,
  type TrackingStage,
} from "@samkn/contracts";
import { formatNairobiDateTime } from "@samkn/shared";
import { apiUrl } from "@/lib/api-url";

interface TrackingRow {
  id: string;
  referenceNumber: string;
  billOfLading: string;
  clientName: string;
  currentStatus: TrackingStage;
  notes: string;
  isPublicVisible: boolean;
  lastUpdatedAt: string;
}

function TrackingManagerContent() {
  const [items, setItems] = useState<TrackingRow[]>([]);
  const [referenceNumber, setReferenceNumber] = useState("");
  const [billOfLading, setBillOfLading] = useState("");
  const [clientName, setClientName] = useState("");
  const [currentStatus, setCurrentStatus] = useState<TrackingStage>("DOCUMENTS_RECEIVED");
  const [notes, setNotes] = useState("");

  async function load() {
    const res = await fetch(apiUrl("/api/v1/admin/tracking"), { credentials: "include" });
    if (res.ok) {
      const body = (await res.json()) as { items: TrackingRow[] };
      setItems(body.items);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch(apiUrl("/api/v1/admin/tracking"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        referenceNumber,
        billOfLading,
        clientName,
        currentStatus,
        notes,
        isPublicVisible: true,
      }),
    });
    if (res.ok) {
      setReferenceNumber("");
      setBillOfLading("");
      setClientName("");
      setNotes("");
      await load();
    }
  }

  async function handleStageUpdate(id: string, nextStatus: TrackingStage) {
    await fetch(apiUrl(`/api/v1/admin/tracking/${id}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ currentStatus: nextStatus, notes: `Updated to ${nextStatus}` }),
    });
    await load();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2348]">Cargo Tracking Milestones</h1>
        <p className="text-sm text-[#4E5968]">
          Manage shipment milestones. Public lookup remains gated until enabled in Site Settings.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm space-y-4"
      >
        <h2 className="text-base font-bold text-[#0B2348]">Create Shipment Record</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Reference (e.g. SKN-FILE-001)"
            value={referenceNumber}
            onChange={(e) => setReferenceNumber(e.target.value)}
            className="rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Bill of Lading (optional)"
            value={billOfLading}
            onChange={(e) => setBillOfLading(e.target.value)}
            className="rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Client Name"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
          />
          <select
            value={currentStatus}
            onChange={(e) => setCurrentStatus(e.target.value as TrackingStage)}
            className="rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
          >
            {TRACKING_STAGES.map((st) => (
              <option key={st} value={st}>
                {TRACKING_STAGE_LABELS[st]}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Operations milestone note"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="flex-1 rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-md bg-[#0B2348] px-5 py-2 text-sm font-semibold text-white"
          >
            Create Record
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-xl border border-[#D8E0EB] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#D8E0EB] bg-[#F2F5F9] text-xs uppercase text-[#4E5968]">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Current Stage</th>
              <th className="px-4 py-3">Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D8E0EB]">
            {items.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-mono text-xs font-semibold text-[#0B2348]">
                  {row.referenceNumber}
                  {row.billOfLading ? (
                    <div className="text-[11px] font-normal text-[#4E5968]">
                      B/L: {row.billOfLading}
                    </div>
                  ) : null}
                </td>
                <td className="px-4 py-3">{row.clientName}</td>
                <td className="px-4 py-3">
                  <select
                    value={row.currentStatus}
                    onChange={(e) =>
                      void handleStageUpdate(row.id, e.target.value as TrackingStage)
                    }
                    className="rounded-md border border-[#B9C5D6] px-2.5 py-1.5 text-xs font-semibold"
                  >
                    {TRACKING_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {TRACKING_STAGE_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-xs text-[#4E5968]">
                  {formatNairobiDateTime(row.lastUpdatedAt)} EAT
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminTrackingPage() {
  return <AdminShell>{() => <TrackingManagerContent />}</AdminShell>;
}
