"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AdminShell } from "@/components/AdminShell";
import { apiUrl } from "@/lib/api-url";
import {
  CARGO_TYPE_LABELS,
  ENQUIRY_STATUS_LABELS,
  ENQUIRY_STATUSES,
  SERVICE_TYPE_LABELS,
  type CargoType,
  type EnquiryStatus,
  type ServiceType,
} from "@samkn/contracts";
import { formatNairobiDateTime } from "@samkn/shared";

interface EnquiryDetail {
  enquiry: {
    id: string;
    publicReference: string;
    fullName: string;
    companyName: string;
    phone: string;
    email: string;
    serviceType: ServiceType;
    tradeDirection: string;
    cargoType: CargoType;
    cargoDescription: string;
    origin: string;
    destination: string;
    mode: string;
    volume: string;
    expectedDate: string;
    documentsAvailable: string[];
    message: string;
    status: EnquiryStatus;
    assignedUserId: string | null;
    notificationStatus: string;
    createdAt: string;
  };
  notes: Array<{ id: string; note: string; createdAt: string; authorName: string }>;
  events: Array<{
    id: string;
    eventType: string;
    previousStatus: EnquiryStatus | null;
    newStatus: EnquiryStatus | null;
    createdAt: string;
  }>;
  staffList: Array<{ id: string; displayName: string; role: string }>;
}

function EnquiryDetailContent({ id }: { id: string }) {
  const [data, setData] = useState<EnquiryDetail | null>(null);
  const [status, setStatus] = useState<EnquiryStatus>("NEW");
  const [assignedUserId, setAssignedUserId] = useState<string>("");
  const [newNote, setNewNote] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch(apiUrl(`/api/v1/admin/enquiries/${encodeURIComponent(id)}`), {
      credentials: "include",
    });
    if (res.ok) {
      const body = (await res.json()) as EnquiryDetail;
      setData(body);
      setStatus(body.enquiry.status);
      setAssignedUserId(body.enquiry.assignedUserId ?? "");
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch(apiUrl(`/api/v1/admin/enquiries/${encodeURIComponent(id)}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        status,
        assignedUserId: assignedUserId || null,
      }),
    });
    await load();
    setSaving(false);
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!newNote.trim()) return;
    await fetch(apiUrl(`/api/v1/admin/enquiries/${encodeURIComponent(id)}/notes`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ note: newNote.trim() }),
    });
    setNewNote("");
    await load();
  }

  if (!data) {
    return <p className="text-sm text-[#4E5968]">Loading enquiry...</p>;
  }

  const { enquiry } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin/enquiries" className="text-xs font-semibold text-[#0B2348] underline">
            ← Back to Enquiries
          </Link>
          <h1 className="mt-1 font-mono text-2xl font-bold text-[#0B2348]">
            {enquiry.publicReference}
          </h1>
          <p className="text-xs text-[#4E5968]">
            Submitted {formatNairobiDateTime(enquiry.createdAt)} EAT • Email alert:{" "}
            {enquiry.notificationStatus}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Submitted Details */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-[#0B2348]">Shipment &amp; Contact Details</h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#4E5968]">Contact Name</dt>
                <dd className="font-semibold">{enquiry.fullName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5968]">Company</dt>
                <dd>{enquiry.companyName || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5968]">Phone</dt>
                <dd className="font-semibold">{enquiry.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5968]">Email</dt>
                <dd>{enquiry.email || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5968]">Service Requested</dt>
                <dd>{SERVICE_TYPE_LABELS[enquiry.serviceType]}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5968]">Cargo Type</dt>
                <dd>{CARGO_TYPE_LABELS[enquiry.cargoType]}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#4E5968]">Cargo Description</dt>
                <dd className="mt-0.5">{enquiry.cargoDescription}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5968]">Origin → Destination</dt>
                <dd>
                  {enquiry.origin} → {enquiry.destination}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4E5968]">Mode / Volume</dt>
                <dd>
                  {enquiry.mode} {enquiry.volume ? `• ${enquiry.volume}` : ""}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#4E5968]">Documents Checked</dt>
                <dd>{enquiry.documentsAvailable.join(", ") || "None selected"}</dd>
              </div>
              {enquiry.message ? (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#4E5968]">Additional Notes</dt>
                  <dd className="mt-1 rounded-md bg-[#F2F5F9] p-3">{enquiry.message}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          {/* Internal Notes */}
          <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-[#0B2348]">Internal Staff Notes</h2>
            <form onSubmit={handleAddNote} className="mt-3 flex gap-2">
              <input
                type="text"
                placeholder="Add internal assessment note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className="flex-1 rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-md bg-[#0B2348] px-4 py-2 text-sm font-semibold text-white"
              >
                Add Note
              </button>
            </form>
            <ul className="mt-4 space-y-3 text-sm">
              {data.notes.map((n) => (
                <li key={n.id} className="rounded-md bg-[#F2F5F9] p-3">
                  <p>{n.note}</p>
                  <p className="mt-1 text-xs text-[#4E5968]">
                    {n.authorName} • {formatNairobiDateTime(n.createdAt)} EAT
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Status & Timeline */}
        <div className="space-y-6">
          <form
            onSubmit={handleUpdate}
            className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm space-y-4"
          >
            <h2 className="text-base font-bold text-[#0B2348]">Workflow &amp; Assignment</h2>
            <div>
              <label htmlFor="enq-status" className="block text-xs font-semibold text-[#4E5968]">
                Status
              </label>
              <select
                id="enq-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as EnquiryStatus)}
                className="mt-1 block w-full rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
              >
                {ENQUIRY_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {ENQUIRY_STATUS_LABELS[st]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="enq-owner" className="block text-xs font-semibold text-[#4E5968]">
                Assigned Staff Member
              </label>
              <select
                id="enq-owner"
                value={assignedUserId}
                onChange={(e) => setAssignedUserId(e.target.value)}
                className="mt-1 block w-full rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
              >
                <option value="">Unassigned</option>
                {data.staffList.map((staff) => (
                  <option key={staff.id} value={staff.id}>
                    {staff.displayName} ({staff.role})
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-md bg-[#F2A900] px-4 py-2 text-sm font-semibold text-[#0B2348]"
            >
              {saving ? "Saving..." : "Save Status & Assignment"}
            </button>
          </form>

          <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-[#0B2348]">Event Timeline</h2>
            <ul className="mt-3 space-y-2.5 text-xs">
              {data.events.map((ev) => (
                <li key={ev.id} className="border-b border-[#F2F5F9] pb-2">
                  <div className="font-semibold text-[#0B2348]">{ev.eventType}</div>
                  {ev.newStatus ? (
                    <div className="text-[#4E5968]">
                      {ev.previousStatus ?? "—"} → {ev.newStatus}
                    </div>
                  ) : null}
                  <div className="text-[#4E5968]">{formatNairobiDateTime(ev.createdAt)} EAT</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminEnquiryQueryView() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  if (!id) {
    return (
      <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 text-sm text-[#4E5968]">
        No enquiry selected.{" "}
        <Link href="/admin/enquiries" className="font-semibold text-[#0B2348] underline">
          Return to Enquiries
        </Link>
      </div>
    );
  }
  return <AdminShell>{() => <EnquiryDetailContent id={id} />}</AdminShell>;
}

export default function AdminEnquiryDetailPage() {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-[#4E5968]">Loading enquiry...</p>}>
      <AdminEnquiryQueryView />
    </Suspense>
  );
}
