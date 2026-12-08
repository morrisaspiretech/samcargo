"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Box,
  Check,
  FileCheck2,
  Package,
  Plane,
  Scale,
  ShieldCheck,
  TrainFront,
  Truck,
} from "lucide-react";

type ExplorerTab = "gateways" | "cargo" | "compliance";

const GATEWAYS = [
  {
    name: "Mombasa Port (Kilindini)",
    badge: "Primary Sea Terminal",
    icon: Anchor,
    summary:
      "Kenya's main ocean gateway handling Full Container Load (FCL), vehicles, and commercial cargo arriving along the East African coast.",
    notes: [
      "SAM KN CARGO operates directly in Mombasa",
      "Pre-arrival checks protect shipping line free days",
      "Covers KPA terminal verification & customs release",
    ],
  },
  {
    name: "Mombasa CFS Yards",
    badge: "Container Freight Stations",
    icon: TrainFront,
    summary:
      "Appointed Container Freight Stations around Mombasa where manifested FCL containers and LCL consolidated cargo are deconsolidated and cleared.",
    notes: [
      "Handles LCL unpacking & FCL CFS-nominated releases",
      "Requires KRA iCMS entry, CFS charges & delivery order",
      "Direct Mombasa ground team reduces follow-up friction",
    ],
  },
  {
    name: "Mombasa Air & Regional Gateways",
    badge: "Air & Corridor Dispatch",
    icon: Plane,
    summary:
      "Air Waybill cargo handling and onward road dispatch from Mombasa to commercial destinations across Kenya and the region.",
    notes: [
      "Urgent air cargo uses Air Waybill (AWB) documentation",
      "Post-release loading coordinated directly from port/CFS",
      "Confirm specific route coverage on your enquiry",
    ],
  },
];

const CARGO_PROFILES = [
  {
    id: "fcl",
    label: "FCL Container (20ft / 40ft)",
    icon: Box,
    cargoParam: "GENERAL_CARGO",
    modeParam: "SEA",
    summary:
      "Dedicated container shipments where timing your pre-arrival paperwork protects shipping line free days and prevents container demurrage.",
    checklist: [
      "Commercial Invoice & Packing List",
      "Original / Telex Bill of Lading",
      "IDF & KEBS PVoC Certificate (where applicable)",
      "Container count & size (20ft / 40ft / High Cube)",
    ],
  },
  {
    id: "lcl",
    label: "LCL / Consolidated Cargo",
    icon: Package,
    cargoParam: "GENERAL_CARGO",
    modeParam: "SEA",
    summary:
      "Shared container cargo charged by CBM weight/volume and cleared through a deconsolidation Container Freight Station (CFS).",
    checklist: [
      "House Bill of Lading (HBL)",
      "Accurate CBM & gross weight",
      "Itemized invoice & packing list",
      "Consignee KRA PIN & permits if regulated",
    ],
  },
  {
    id: "air",
    label: "Urgent Air Freight",
    icon: Plane,
    cargoParam: "GENERAL_CARGO",
    modeParam: "AIR",
    summary:
      "High-urgency spares, electronics, or commercial parcels where airline storage free time is typically shorter than sea ports.",
    checklist: [
      "Master / House Air Waybill (AWB)",
      "Gross weight & chargeable weight",
      "Commercial Invoice prior to flight arrival",
      "Agency permit if regulated (e.g. electronics/medical)",
    ],
  },
  {
    id: "vehicles",
    label: "Vehicles & Machinery",
    icon: Truck,
    cargoParam: "VEHICLES",
    modeParam: "SEA",
    summary:
      "Motor vehicles and industrial equipment requiring chassis/engine verification, age-rule checks, and valuation review.",
    checklist: [
      "Logbook / Export Certificate & JEVIC/PVoC where applicable",
      "Bill of Lading with chassis & engine numbers",
      "Commercial / Purchase Invoice",
      "Exact model, year of manufacture & engine CC",
    ],
  },
];

export function CargoPreparationExplorer() {
  const [activeTab, setActiveTab] = useState<ExplorerTab>("gateways");
  const [selectedCargoId, setSelectedCargoId] = useState<string>("fcl");

  const activeCargo =
    CARGO_PROFILES.find((c) => c.id === selectedCargoId) ?? CARGO_PROFILES[0]!;

  return (
    <div className="rounded-2xl border border-[#D8E0EB] bg-white shadow-sm overflow-hidden">
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Cargo preparation topics"
        className="flex flex-wrap gap-2 border-b border-[#D8E0EB] bg-[#F8FAFC] p-3 sm:px-6"
      >
        {[
          { id: "gateways" as const, label: "Kenya Cargo Gateways", icon: Anchor },
          { id: "cargo" as const, label: "Cargo Types & Readiness", icon: Package },
          { id: "compliance" as const, label: "iCMS, PVoC & Quote Fairness", icon: Scale },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`btn-tactile inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-[#0B2348] text-white shadow-sm"
                  : "bg-white text-[#4E5968] border border-[#D8E0EB] hover:border-[#0B2348] hover:text-[#0B2348]"
              }`}
            >
              <tab.icon
                className={`h-4 w-4 ${isActive ? "text-[#F2A900]" : "text-[#4E5968]"}`}
                aria-hidden="true"
              />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Kenya Gateways */}
      {activeTab === "gateways" ? (
        <div role="tabpanel" className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {GATEWAYS.map((gw) => (
              <div
                key={gw.name}
                className="flex flex-col justify-between rounded-xl border border-[#D8E0EB] bg-[#F8FAFC] p-5 transition-all hover:border-[#F2A900] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2348] text-[#F2A900]">
                      <gw.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B2348] border border-[#D8E0EB]">
                      {gw.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B2348]">{gw.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">{gw.summary}</p>
                </div>

                <ul className="mt-4 space-y-2 border-t border-[#E6ECF4] pt-4 text-xs text-[#202A36]">
                  {gw.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#176B45]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#4E5968]">
            Overview of Mombasa clearance points for educational guidance. SAM KN CARGO operates
            from Mombasa; confirm specific terminal or corridor handling when submitting your
            shipment enquiry.
          </p>
        </div>
      ) : null}

      {/* Tab 2: Cargo Types */}
      {activeTab === "cargo" ? (
        <div role="tabpanel" className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              {CARGO_PROFILES.map((profile) => {
                const selected = profile.id === activeCargo.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setSelectedCargoId(profile.id)}
                    className={`btn-tactile flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                      selected
                        ? "border-[#0B2348] bg-[#0B2348] text-white shadow-sm"
                        : "border-[#D8E0EB] bg-[#F8FAFC] text-[#0B2348] hover:border-[#F2A900] hover:bg-white"
                    }`}
                  >
                    <profile.icon
                      className={`h-5 w-5 shrink-0 ${
                        selected ? "text-[#F2A900]" : "text-[#0B2348]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold">{profile.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#D8E0EB] bg-[#F8FAFC] p-6 lg:col-span-8">
              <div>
                <h3 className="text-xl font-bold text-[#0B2348]">{activeCargo.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#202A36]">
                  {activeCargo.summary}
                </p>

                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#4E5968]">
                  Typical Pre-Arrival Details &amp; Documents
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeCargo.checklist.map((doc) => (
                    <div
                      key={doc}
                      className="flex items-start gap-2 rounded-lg border border-[#D8E0EB] bg-white p-3 text-xs font-medium text-[#202A36]"
                    >
                      <FileCheck2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8E0EB] pt-4">
                <span className="text-xs text-[#4E5968]">
                  Exact requirements vary by commodity &amp; current KRA rules.
                </span>
                <Link
                  href={`/quote?cargo=${activeCargo.cargoParam}&mode=${activeCargo.modeParam}`}
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#F2A900] px-4 py-2 text-xs font-bold text-[#0B2348] hover:bg-[#D99600]"
                >
                  Request Quote for {activeCargo.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Tab 3: iCMS, PVoC & Quote Fairness */}
      {activeTab === "compliance" ? (
        <div role="tabpanel" className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#D8E0EB] bg-[#F8FAFC] p-5">
              <div className="flex items-center gap-2 text-[#0B2348]">
                <ShieldCheck className="h-5 w-5 text-[#F2A900]" aria-hidden="true" />
                <h3 className="text-base font-bold">Key Kenyan Customs Terms</h3>
              </div>
              <dl className="mt-4 space-y-3 text-xs leading-relaxed text-[#202A36]">
                <div>
                  <dt className="font-bold text-[#0B2348]">KRA iCMS</dt>
                  <dd className="text-[#4E5968]">
                    Kenya Revenue Authority&apos;s electronic customs entry system where tariff
                    classifications and import/export declarations are lodged.
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-[#0B2348]">IDF &amp; KEBS PVoC / Local CoC</dt>
                  <dd className="text-[#4E5968]">
                    Import Declaration Forms and Kenya Bureau of Standards conformity certificates
                    required for regulated imports prior to shipment.
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-[#0B2348]">Partner Government Agencies (OGA)</dt>
                  <dd className="text-[#4E5968]">
                    Agencies such as KEPHIS, Port Health, or NTSA whose permits may be required
                    alongside KRA release depending on the commodity.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl bg-[#071A35] p-5 text-white">
              <div className="flex items-center gap-2">
                <Scale className="h-5 w-5 text-[#F2A900]" aria-hidden="true" />
                <h3 className="text-base font-bold">How to Compare Clearing Quotes Fairly</h3>
              </div>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-200">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Match Incoterms (EXW / FOB / CIF):</strong>{" "}
                    Confirm whether origin pickup and sea/air freight are included or if the supplier
                    pays up to Mombasa.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Separate Duties From Service Fees:</strong> KRA
                    duties, VAT, IDF, and RDL depend on HS code and assessed customs value.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                  <span>
                    <strong className="text-white">Carrier Tracking ≠ Port Release:</strong> Vessel
                    arrival on carrier tracking does not mean KRA and terminal release are complete.
                  </span>
                </li>
              </ul>
              <div className="mt-5">
                <Link
                  href="/resources/how-to-compare-freight-and-clearing-quotes-fairly"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F2A900] hover:underline"
                >
                  Read the full quote comparison guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
