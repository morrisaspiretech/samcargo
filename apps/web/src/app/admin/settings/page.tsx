"use client";

import React, { useEffect, useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import {
  OWNER_VERIFICATION_CHECKLIST,
  type SiteSettingsPublic,
} from "@samkn/contracts";
import { apiUrl } from "@/lib/api-url";

function SettingsContent() {
  const [settings, setSettings] = useState<SiteSettingsPublic | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch(apiUrl("/api/v1/admin/settings"), { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) return;
        const body = (await res.json()) as { settings: SiteSettingsPublic };
        setSettings(body.settings);
      });
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSavedMsg(null);
    const res = await fetch(apiUrl("/api/v1/admin/settings"), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      setSavedMsg("Site settings and verification gates saved.");
    }
  }

  if (!settings) {
    return <p className="text-sm text-[#4E5968]">Loading site settings...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0B2348]">
          Site Settings &amp; Owner Verification Gate
        </h1>
        <p className="text-sm text-[#4E5968]">
          Enable public channels and verified business claims only after owner confirmation.
        </p>
      </div>

      {savedMsg ? (
        <div className="rounded-md border border-[#176B45] bg-[#ECFDF3] p-3 text-sm font-medium text-[#125335]">
          {savedMsg}
        </div>
      ) : null}

      <form
        onSubmit={handleSave}
        className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm space-y-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-[#4E5968]">
              Legal Entity Name (OC-01)
            </label>
            <input
              type="text"
              value={settings.legalEntityName ?? ""}
              onChange={(e) =>
                setSettings({ ...settings, legalEntityName: e.target.value || null })
              }
              className="mt-1 block w-full rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4E5968]">
              Monitored Business Email (OC-07)
            </label>
            <input
              type="email"
              value={settings.emailAddress ?? ""}
              onChange={(e) =>
                setSettings({ ...settings, emailAddress: e.target.value || null })
              }
              className="mt-1 block w-full rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4E5968]">
              Verified Office Address (OC-08)
            </label>
            <input
              type="text"
              value={settings.officeAddress ?? ""}
              onChange={(e) =>
                setSettings({ ...settings, officeAddress: e.target.value || null })
              }
              className="mt-1 block w-full rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4E5968]">
              Verified Office Hours (OC-08)
            </label>
            <input
              type="text"
              value={settings.officeHours ?? ""}
              onChange={(e) =>
                setSettings({ ...settings, officeHours: e.target.value || null })
              }
              className="mt-1 block w-full rounded-md border border-[#B9C5D6] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <fieldset className="space-y-2 border-t border-[#D8E0EB] pt-4">
          <legend className="text-sm font-bold text-[#0B2348]">Feature &amp; Claim Gates</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { key: "enableWhatsApp", label: "Enable WhatsApp Button & Links (OC-07)" },
              { key: "enablePublicTracking", label: "Enable Public Cargo Tracking (OC-06)" },
              { key: "enableExportPage", label: "Enable Export Service Page (OC-03)" },
              { key: "enableMapEmbed", label: "Enable Mombasa Map Embed (OC-08)" },
              { key: "customsLicenceVerified", label: "KRA Customs Licence Verified (OC-02)" },
              { key: "enableCareersForm", label: "Enable Online Careers Form" },
            ].map((flag) => (
              <label
                key={flag.key}
                className="flex cursor-pointer items-center gap-2.5 rounded-md border border-[#D8E0EB] p-3 text-sm"
              >
                <input
                  type="checkbox"
                  checked={Boolean(settings[flag.key as keyof SiteSettingsPublic])}
                  onChange={(e) =>
                    setSettings({ ...settings, [flag.key]: e.target.checked })
                  }
                  className="h-4 w-4"
                />
                <span>{flag.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          className="rounded-md bg-[#F2A900] px-5 py-2.5 text-sm font-semibold text-[#0B2348]"
        >
          Save Settings
        </button>
      </form>

      <div className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
        <h2 className="text-base font-bold text-[#0B2348]">Owner Verification Checklist</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#D8E0EB] bg-[#F2F5F9] text-[#4E5968]">
              <tr>
                <th className="px-3 py-2">Code</th>
                <th className="px-3 py-2">Area</th>
                <th className="px-3 py-2">Question to Confirm</th>
                <th className="px-3 py-2">Safe Default</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0EB]">
              {OWNER_VERIFICATION_CHECKLIST.map((item) => (
                <tr key={item.id}>
                  <td className="px-3 py-2 font-mono font-bold text-[#0B2348]">{item.id}</td>
                  <td className="px-3 py-2 font-semibold">{item.area}</td>
                  <td className="px-3 py-2">{item.question}</td>
                  <td className="px-3 py-2 text-[#4E5968]">{item.defaultSafeBehavior}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function AdminSettingsPage() {
  return <AdminShell>{() => <SettingsContent />}</AdminShell>;
}
