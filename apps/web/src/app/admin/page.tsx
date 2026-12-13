"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { ENQUIRY_STATUS_LABELS, SERVICE_TYPE_LABELS, type EnquiryStatus, type ServiceType } from "@samkn/contracts";
import { formatNairobiDateTime } from "@samkn/shared";
import { apiUrl } from "@/lib/api-url";

interface DashboardData {
  counts: {
    today: number;
    last7Days: number;
    last30Days: number;
    unassigned: number;
    overdueFollowUps: number;
  };
  byStatus: Array<{ status: EnquiryStatus; count: number }>;
  byService: Array<{ serviceType: ServiceType; count: number }>;
  recentEvents: Array<{
    id: string;
    enquiryId: string;
    eventType: string;
    previousStatus: EnquiryStatus | null;
    newStatus: EnquiryStatus | null;
    createdAt: string;
  }>;
  systemHealth: {
    database: string;
    failedEmailNotifications: number;
  };
}

function DashboardContent() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(apiUrl("/api/v1/admin/dashboard"), { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load dashboard.");
        return (await res.json()) as DashboardData;
      })
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Error"));
  }, []);

  if (error) {
    return <p className="text-sm text-[#B42318]">{error}</p>;
  }
  if (!data) {
    return <p className="text-sm text-[#4E5968]">Loading live dashboard metrics...</p>;
  }

  const statCards = [
    { label: "New Today", value: data.counts.today },
    { label: "Last 7 Days", value: data.counts.last7Days },
    { label: "Last 30 Days", value: data.counts.last30Days },
    { label: "Unassigned", value: data.counts.unassigned },
    { label: "Overdue Follow-Ups", value: data.counts.overdueFollowUps },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B2348]">Operations Dashboard</h1>
          <p className="text-sm text-[#4E5968]">
            Live enquiry pipeline, follow-up alerts, and platform health.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/enquiries"
            className="rounded-md bg-[#0B2348] px-4 py-2 text-sm font-semibold text-white"
          >
            Manage Enquiries
          </Link>
          <Link
            href="/admin/settings"
            className="rounded-md bg-[#F2A900] px-4 py-2 text-sm font-semibold text-[#0B2348]"
          >
            Owner Verification Flags
          </Link>
        </div>
      </div>

      {/* Live Counts */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-[#D8E0EB] bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-[#0B2348]">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Status Breakdown */}
        <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#0B2348]">Enquiries by Status</h2>
          {data.byStatus.length === 0 ? (
            <p className="mt-3 text-sm text-[#4E5968]">No enquiries recorded yet.</p>
          ) : (
            <ul className="mt-4 space-y-2 text-sm">
              {data.byStatus.map((row) => (
                <li
                  key={row.status}
                  className="flex items-center justify-between border-b border-[#F2F5F9] pb-2"
                >
                  <span>{ENQUIRY_STATUS_LABELS[row.status] ?? row.status}</span>
                  <strong className="text-[#0B2348]">{row.count}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Service Breakdown */}
        <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#0B2348]">Enquiries by Service</h2>
          {data.byService.length === 0 ? (
            <p className="mt-3 text-sm text-[#4E5968]">No enquiries recorded yet.</p>
          ) : (
            <ul className="mt-4 space-y-2 text-sm">
              {data.byService.map((row) => (
                <li
                  key={row.serviceType}
                  className="flex items-center justify-between border-b border-[#F2F5F9] pb-2"
                >
                  <span>{SERVICE_TYPE_LABELS[row.serviceType] ?? row.serviceType}</span>
                  <strong className="text-[#0B2348]">{row.count}</strong>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-base font-bold text-[#0B2348]">Recent Activity Feed</h2>
          {data.recentEvents.length === 0 ? (
            <p className="mt-3 text-sm text-[#4E5968]">No activity events recorded yet.</p>
          ) : (
            <ul className="mt-4 space-y-3 text-sm">
              {data.recentEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2F5F9] pb-2"
                >
                  <div>
                    <Link
                      href={`/admin/enquiries/view?id=${encodeURIComponent(ev.enquiryId)}`}
                      className="font-semibold text-[#0B2348] hover:underline"
                    >
                      {ev.eventType}
                    </Link>
                    {ev.newStatus ? (
                      <span className="ml-2 text-xs text-[#4E5968]">→ {ev.newStatus}</span>
                    ) : null}
                  </div>
                  <span className="text-xs text-[#4E5968]">
                    {formatNairobiDateTime(ev.createdAt)} EAT
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* System Health */}
        <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#0B2348]">System Health</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-[#4E5968]">Database</dt>
              <dd className="font-semibold text-[#176B45] uppercase">
                {data.systemHealth.database}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#4E5968]">Failed Email Alerts</dt>
              <dd
                className={`font-semibold ${
                  data.systemHealth.failedEmailNotifications > 0
                    ? "text-[#B42318]"
                    : "text-[#176B45]"
                }`}
              >
                {data.systemHealth.failedEmailNotifications}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return <AdminShell>{() => <DashboardContent />}</AdminShell>;
}
