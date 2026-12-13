"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { formatNairobiDateTime } from "@samkn/shared";
import { apiUrl } from "@/lib/api-url";

interface AuditRow {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
}

function AuditContent() {
  const [items, setItems] = useState<AuditRow[]>([]);

  useEffect(() => {
    fetch(apiUrl("/api/v1/admin/audit-logs"), { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) return;
        const body = (await res.json()) as { items: AuditRow[] };
        setItems(body.items);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2348]">Audit Log</h1>
        <p className="text-sm text-[#4E5968]">
          Immutable record of administrative actions, status transitions, and exports.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#D8E0EB] bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#D8E0EB] bg-[#F2F5F9] text-xs uppercase text-[#4E5968]">
            <tr>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Entity</th>
              <th className="px-4 py-3">Entity ID</th>
              <th className="px-4 py-3">Timestamp (EAT)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D8E0EB]">
            {items.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-mono text-xs font-semibold text-[#0B2348]">
                  {row.action}
                </td>
                <td className="px-4 py-3">{row.entityType}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#4E5968]">{row.entityId}</td>
                <td className="px-4 py-3 text-xs text-[#4E5968]">
                  {formatNairobiDateTime(row.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminAuditPage() {
  return <AdminShell>{() => <AuditContent />}</AdminShell>;
}
