"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  ArrowRight,
  Box,
  Check,
  FileCheck2,
  Package,
  Phone,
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
    image: "/images/gateway-kilindini-port.jpg",
    alt: "Deep-water container port terminal with gantry cranes and berthed vessel",
    icon: Anchor,
    summary:
      "Kenya's main ocean gateway handling Full Container Load (FCL), vehicles, and commercial cargo arriving along the East African coast.",
    notes: [
      "Direct Mombasa operations team on the ground",
      "Pre-arrival checks protect shipping line free days",
      "KPA terminal verification & customs release follow-up",
    ],
    ctaLabel: "Quote Kilindini Clearance",
    ctaHref: "/quote?service=IMPORT_CLEARANCE&mode=SEA",
  },
  {
    name: "Mombasa CFS Yards",
    badge: "Container Freight Stations",
    image: "/images/gateway-cfs-yard.jpg",
    alt: "Container Freight Station yard with stacked containers and reach-stacker",
    icon: TrainFront,
    summary:
      "Appointed Container Freight Stations around Mombasa where manifested FCL containers and LCL consolidated cargo are deconsolidated and cleared.",
    notes: [
      "LCL unpacking & FCL CFS-nominated releases",
      "KRA iCMS entry, CFS charges & delivery order",
      "Fast on-site document handover in Mombasa",
    ],
    ctaLabel: "Quote CFS Release",
    ctaHref: "/quote?service=CUSTOMS_CLEARANCE&mode=SEA",
  },
  {
    name: "Air & Regional Corridor Dispatch",
    badge: "Air & Road Haulage",
    image: "/images/gateway-air-corridor.jpg",
    alt: "Freight truck hauling a blue shipping container with cargo aircraft in the sky",
    icon: Plane,
    summary:
      "Air Waybill cargo handling and onward road dispatch from Mombasa to commercial destinations across Kenya and the region.",
    notes: [
      "Urgent Air Waybill (AWB) clearance coordination",
      "Post-release truck loading directly from port/CFS",
      "Confirm destination corridor scope on your enquiry",
    ],
    ctaLabel: "Plan Corridor Dispatch",
    ctaHref: "/quote?service=PORT_TO_DOOR_LOGISTICS",
  },
];

const CARGO_PROFILES = [
  {
    id: "fcl",
    label: "FCL Container (20ft / 40ft)",
    badge: "Dedicated Container",
    image: "/images/gateway-kilindini-port.jpg",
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
    badge: "Shared Container • CBM",
    image: "/images/gateway-cfs-yard.jpg",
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
    badge: "Time-Critical AWB",
    image: "/images/gateway-air-corridor.jpg",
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
    badge: "RoRo / Flat Rack",
    image: "/images/operations-customs-team.jpg",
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
    <div className="overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm">
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Cargo preparation topics"
        className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8E0EB] bg-[#F8FAFC] p-3.5 sm:px-6"
      >
        <div className="flex flex-wrap gap-2">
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
                className={`btn-tactile inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#0B2348] text-white shadow-sm"
                    : "border border-[#D8E0EB] bg-white text-[#4E5968] hover:border-[#0B2348] hover:text-[#0B2348]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full transition-colors ${
                    isActive ? "bg-[#F2A900]" : "bg-[#D8E0EB]"
                  }`}
                  aria-hidden="true"
                />
                {tab.label}
              </button>
            );
          })}
        </div>

        <Link
          href="/how-it-works"
          className="hidden items-center gap-1.5 text-xs font-bold text-[#0B2348] hover:text-[#D99600] lg:inline-flex"
        >
          Full Clearance Guide
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Tab 1: Kenya Gateways */}
      {activeTab === "gateways" ? (
        <div role="tabpanel" className="p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {GATEWAYS.map((gw) => (
              <article
                key={gw.name}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-xl"
              >
                <div>
                  {/* Photo Header with Frosted Glass Badge (Screenshot 3 signature style) */}
                  <div className="relative h-44 w-full overflow-hidden bg-[#071A35]">
                    <Image
                      src={gw.image}
                      alt={gw.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/85 via-[#071A35]/25 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#071A35]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                        {gw.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
                      <h3 className="text-lg font-bold leading-snug text-white drop-shadow-sm">
                        {gw.name}
                      </h3>
                      <gw.icon className="h-5 w-5 shrink-0 text-[#F2A900]" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <p className="text-sm leading-relaxed text-[#4E5968]">{gw.summary}</p>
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
                </div>

                {/* Proper CTA Footer */}
                <div className="flex items-center justify-between gap-2 border-t border-[#E6ECF4] bg-[#F8FAFC] px-5 py-3.5">
                  <Link
                    href={gw.ctaHref}
                    className="btn-tactile group/cta inline-flex w-full items-center justify-between rounded-lg bg-[#0B2348] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#F2A900] hover:text-[#0B2348]"
                  >
                    <span>{gw.ctaLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/cta:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] px-4 py-3 text-xs text-[#4E5968]">
            <span>
              SAM KN CARGO operates directly from Mombasa — confirm your specific port terminal,
              CFS yard, or inland destination on your enquiry.
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-bold text-[#0B2348] hover:text-[#D99600]"
            >
              Speak With Mombasa Desk
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}

      {/* Tab 2: Cargo Types */}
      {activeTab === "cargo" ? (
        <div role="tabpanel" className="p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-4">
              {CARGO_PROFILES.map((profile) => {
                const selected = profile.id === activeCargo.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setSelectedCargoId(profile.id)}
                    className={`btn-tactile flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                      selected
                        ? "border-[#0B2348] bg-[#0B2348] text-white shadow-md"
                        : "border-[#D8E0EB] bg-[#F8FAFC] text-[#0B2348] hover:border-[#F2A900] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <profile.icon
                        className={`h-5 w-5 shrink-0 ${
                          selected ? "text-[#F2A900]" : "text-[#0B2348]"
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-sm font-bold">{profile.label}</div>
                        <div
                          className={`text-[11px] ${
                            selected ? "text-slate-300" : "text-[#4E5968]"
                          }`}
                        >
                          {profile.badge}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        selected ? "text-[#F2A900]" : "text-[#4E5968]/50"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm lg:col-span-8">
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-[#071A35]">
                  <Image
                    src={activeCargo.image}
                    alt={activeCargo.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/90 via-[#071A35]/60 to-[#071A35]/20" />
                  <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                      {activeCargo.badge}
                    </span>
                    <h3 className="mt-2.5 text-xl font-bold sm:text-2xl">{activeCargo.label}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm leading-relaxed text-[#202A36]">{activeCargo.summary}</p>

                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#4E5968]">
                    Typical Pre-Arrival Details &amp; Documents
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeCargo.checklist.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-start gap-2.5 rounded-xl border border-[#E6ECF4] bg-[#F8FAFC] p-3 text-xs font-medium text-[#202A36]"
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
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-4">
                <span className="text-xs text-[#4E5968]">
                  Exact requirements depend on commodity &amp; current KRA rules.
                </span>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/resources/what-to-prepare-before-requesting-a-clearing-quote"
                    className="btn-tactile inline-flex items-center gap-1 rounded-lg border border-[#0B2348]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#0B2348] hover:border-[#0B2348]"
                  >
                    Checklist Guide
                  </Link>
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
        </div>
      ) : null}

      {/* Tab 3: iCMS, PVoC & Quote Fairness */}
      {activeTab === "compliance" ? (
        <div role="tabpanel" className="p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm">
              <div className="p-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-[#F2F5F9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Kenyan Customs Terms
                </span>
                <h3 className="mt-3 text-xl font-bold text-[#0B2348]">
                  Core Systems &amp; Approvals
                </h3>
                <dl className="mt-4 space-y-3.5 text-xs leading-relaxed text-[#202A36]">
                  <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                    <dt className="font-bold text-[#0B2348]">KRA iCMS</dt>
                    <dd className="mt-1 text-[#4E5968]">
                      Kenya Revenue Authority&apos;s electronic customs entry system where tariff
                      classifications and import/export declarations are lodged.
                    </dd>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                    <dt className="font-bold text-[#0B2348]">IDF &amp; KEBS PVoC / Local CoC</dt>
                    <dd className="mt-1 text-[#4E5968]">
                      Import Declaration Forms and Kenya Bureau of Standards conformity certificates
                      required for regulated imports prior to shipment.
                    </dd>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                    <dt className="font-bold text-[#0B2348]">Partner Government Agencies (OGA)</dt>
                    <dd className="mt-1 text-[#4E5968]">
                      Agencies such as KEPHIS, Port Health, or NTSA whose permits may be required
                      alongside KRA release depending on the commodity.
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-4">
                <Link
                  href="/resources/understanding-customs-clearance-stages-kenya"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2348] hover:text-[#D99600]"
                >
                  Read Customs Clearance Stages Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#071A35] text-white shadow-md">
              <div aria-hidden="true" className="absolute inset-0">
                <Image
                  src="/images/hero-port-maritime.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#071A35]/95 via-[#0B2348]/90 to-[#071A35]/85" />
              </div>

              <div className="relative z-10 p-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Transparent Pricing Check
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">
                  How to Compare Clearing Quotes Fairly
                </h3>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-200">
                  <li className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Match Incoterms (EXW / FOB / CIF):</strong>{" "}
                      Confirm whether origin pickup and sea/air freight are included or if the
                      supplier pays up to Mombasa.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Separate Duties From Service Fees:</strong> KRA
                      duties, VAT, IDF, and RDL depend on HS code and assessed customs value.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A900]" aria-hidden="true" />
                    <span>
                      <strong className="text-white">Carrier Tracking ≠ Port Release:</strong>{" "}
                      Vessel arrival on carrier tracking does not mean KRA and terminal release are
                      complete.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-white/5 px-6 py-4 backdrop-blur-md">
                <Link
                  href="/resources/how-to-compare-freight-and-clearing-quotes-fairly"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F2A900] hover:underline"
                >
                  Full Quote Comparison Guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href="tel:+254797577032"
                  className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#F2A900] px-3.5 py-2 text-xs font-bold text-[#0B2348] hover:bg-[#D99600]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call 0797577032
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
