"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import {
  ENQUIRY_STATUS_LABELS,
  ENQUIRY_STATUSES,
  SERVICE_TYPE_LABELS,
  type EnquiryStatus,
  type ServiceType,
} from "@samkn/contracts";
import { formatNairobiDateTime } from "@samkn/shared";
import { apiUrl } from "@/lib/api-url";

interface EnquiryRow {
  id: string;
  publicReference: string;
  fullName: string;
  companyName: string;
  phone: string;
  serviceType: ServiceType;
  status: EnquiryStatus;
  cargoDescription: string;
  createdAt: string;
}

function EnquiriesListContent() {
  const [items, setItems] = useState<EnquiryRow[]>([]);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (statusFilter) params.set("status", statusFilter);
    if (search.trim()) params.set("q", search.trim());
    const res = await fetch(apiUrl(`/api/v1/admin/enquiries?${params.toString()}`), {
      credentials: "include",
    });
    if (res.ok) {
      const body = (await res.json()) as { items: EnquiryRow[]; total: number };
      setItems(body.items);
      setTotal(body.total);
    }
    setLoading(false);
  }, [statusFilter, search]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B2348]">Enquiries CRM</h1>
          <p className="text-sm text-[#4E5968]">{total} total enquiry record(s)</p>
        </div>
        <a
          href={apiUrl("/api/v1/admin/enquiries/export.csv")}
          className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#0B2348] bg-white px-4 py-2 text-sm font-semibold text-[#0B2348] hover:bg-[#F2F5F9]"
        >
          Export CSV
        </a>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#D8E0EB] bg-white p-4 sm:flex-row">
        <input
          type="search"
          placeholder="Search reference, client name, phone, or cargo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-md border border-[#B9C5D6] px-3.5 py-2 text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-[#B9C5D6] px-3.5 py-2 text-sm"
        >
          <option value="">All Statuses</option>
          {ENQUIRY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {ENQUIRY_STATUS_LABELS[st]}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => void load()}
          className="rounded-md bg-[#0B2348] px-4 py-2 text-sm font-semibold text-white"
        >
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[#D8E0EB] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#D8E0EB] bg-[#F2F5F9] text-xs uppercase text-[#4E5968]">
            <tr>
              <th className="px-4 py-3">Reference</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Submitted (EAT)</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D8E0EB]">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#4E5968]">
                  Loading enquiries...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#4E5968]">
                  No enquiries match your filters.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="hover:bg-[#F2F5F9]/60">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#0B2348]">
                    {item.publicReference}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-[#0B2348]">{item.fullName}</div>
                    {item.companyName ? (
                      <div className="text-xs text-[#4E5968]">{item.companyName}</div>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">{item.phone}</td>
                  <td className="px-4 py-3">{SERVICE_TYPE_LABELS[item.serviceType]}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-[#F2F5F9] px-2.5 py-1 text-xs font-semibold text-[#0B2348]">
                      {ENQUIRY_STATUS_LABELS[item.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#4E5968]">
                    {formatNairobiDateTime(item.createdAt)}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/enquiries/view?id=${encodeURIComponent(item.id)}`}
                      className="font-semibold text-[#0B2348] underline"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminEnquiriesPage() {
  return <AdminShell>{() => <EnquiriesListContent />}</AdminShell>;
}
