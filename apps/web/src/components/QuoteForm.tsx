"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CARGO_TYPE_LABELS,
  CARGO_TYPES,
  CreateQuoteSchema,
  SERVICE_TYPE_LABELS,
  SERVICE_TYPES,
  TRADE_DIRECTIONS,
  TRANSPORT_MODES,
  type CargoType,
  type ServiceType,
  type SiteSettingsPublic,
  type TradeDirection,
  type TransportMode,
} from "@samkn/contracts";
import { buildWhatsAppUrl } from "@samkn/shared";
import { CheckCircle2, MessageCircle, Phone, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { apiUrl } from "@/lib/api-url";

const DOCUMENT_OPTIONS = [
  "Commercial Invoice",
  "Packing List",
  "Bill of Lading / Air Waybill",
  "IDF / Import Permit",
  "Certificate of Conformity (PVoC)",
  "None yet — need guidance",
];

interface FormState {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  serviceType: ServiceType;
  tradeDirection: TradeDirection;
  cargoType: CargoType;
  cargoDescription: string;
  origin: string;
  destination: string;
  mode: TransportMode;
  volume: string;
  expectedDate: string;
  documentsAvailable: string[];
  message: string;
  howDidYouHear: string;
  privacyAccepted: boolean;
  website: string; // honeypot
}

export function QuoteForm({
  config,
  defaultService,
  defaultCargo,
  defaultMode,
}: {
  config: SiteSettingsPublic;
  defaultService?: ServiceType;
  defaultCargo?: CargoType;
  defaultMode?: TransportMode;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [hasStarted, setHasStarted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<{
    publicReference: string;
    message: string;
  } | null>(null);

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const [form, setForm] = useState<FormState>({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    serviceType: defaultService ?? "CUSTOMS_CLEARING",
    tradeDirection: "IMPORT",
    cargoType: defaultCargo ?? "GENERAL_CARGO",
    cargoDescription: "",
    origin: "",
    destination: "",
    mode: defaultMode ?? "NOT_SURE",
    volume: "",
    expectedDate: "",
    documentsAvailable: [],
    message: "",
    howDidYouHear: "",
    privacyAccepted: false,
    website: "",
  });

  useEffect(() => {
    trackEvent("quote_form_view");
  }, []);

  function markStarted() {
    if (!hasStarted) {
      setHasStarted(true);
      trackEvent("quote_form_start");
    }
  }

  function toggleDocument(doc: string) {
    markStarted();
    setForm((prev) => ({
      ...prev,
      documentsAvailable: prev.documentsAvailable.includes(doc)
        ? prev.documentsAvailable.filter((d) => d !== doc)
        : [...prev.documentsAvailable, doc],
    }));
  }

  function validateStep1(): boolean {
    const errors: Record<string, string[]> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = ["Please enter your full name."];
    }
    if (form.phone.trim().length < 7) {
      errors.phone = ["Please enter a valid telephone number (e.g. 0797577032)."];
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = ["Please enter a valid email address."];
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      trackEvent("quote_form_error", { fields: Object.keys(errors).join(",") });
      errorSummaryRef.current?.focus();
      return false;
    }
    setFieldErrors({});
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const parsed = CreateQuoteSchema.safeParse({
      ...form,
      origin: form.origin.trim() || "Not yet confirmed",
      destination: form.destination.trim() || "Not yet confirmed",
    });

    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors as Record<string, string[]>;
      setFieldErrors(flat);
      setSubmitError("Please review the highlighted fields before submitting.");
      trackEvent("quote_form_error", { fields: Object.keys(flat).join(",") });
      setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setSubmitError(null);

    try {
      const res = await fetch(apiUrl("/api/v1/quotes"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const body = (await res.json().catch(() => ({}))) as {
        publicReference?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!res.ok) {
        if (body.fieldErrors) {
          setFieldErrors(body.fieldErrors);
        }
        const fallbackNote =
          res.status === 404 || res.status === 405
            ? `Online quote submission requires our backend API service. Please call ${config.phoneDisplay} or use WhatsApp for immediate Mombasa clearance assistance.`
            : "Unable to submit enquiry right now. Please call us directly.";
        setSubmitError(body.error ?? fallbackNote);
        setTimeout(() => errorSummaryRef.current?.focus(), 0);
        return;
      }

      trackEvent("quote_form_submit", {
        serviceType: form.serviceType,
        tradeDirection: form.tradeDirection,
      });

      setSuccessResult({
        publicReference: body.publicReference ?? "SKN-RECEIVED",
        message: body.message ?? config.responseExpectationNote,
      });
    } catch {
      setSubmitError(
        `Network error while submitting your enquiry. Please try again or call ${config.phoneDisplay}.`
      );
      setTimeout(() => errorSummaryRef.current?.focus(), 0);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (successResult) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[#176B45]/30 bg-[#ECFDF3] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#176B45]" aria-hidden="true" />
          <div>
            <h2 className="text-xl font-bold text-[#0B2348]">Enquiry Submitted</h2>
            <p className="mt-2 text-base text-[#202A36]">{successResult.message}</p>
            <div className="mt-4 rounded-lg border border-[#ABEFC6] bg-white px-4 py-3">
              <div className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                Your Enquiry Reference
              </div>
              <div className="mt-1 font-mono text-lg font-bold text-[#0B2348]">
                {successResult.publicReference}
              </div>
            </div>
            <p className="mt-4 text-sm text-[#4E5968]">
              Keep this reference number handy if you follow up by telephone on{" "}
              <a
                href={`tel:${config.phoneHref}`}
                className="font-semibold text-[#0B2348] underline"
              >
                {config.phoneDisplay}
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0B2348] px-4 py-2 text-sm font-semibold text-white"
              >
                Return to Home
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D8E0EB] bg-white px-4 py-2 text-sm font-semibold text-[#0B2348]"
              >
                Review Clearing Process
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const errorList = Object.entries(fieldErrors).flatMap(([field, msgs]) =>
    msgs.map((msg) => ({ field, msg }))
  );

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappInternational,
    "Hello SAM KN CARGO, I would like to enquire about a shipment. Please let me know what details you need."
  );

  const inputClass =
    "mt-1.5 block w-full rounded-md border border-[#B9C5D6] bg-white px-3.5 py-2.5 text-base text-[#202A36] shadow-sm focus:border-[#0B2348] focus:outline-none";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl border border-[#D8E0EB] bg-white p-6 shadow-sm sm:p-8 lg:col-span-2"
      >
        {/* Step Progress Indicator */}
        <div className="mb-6 flex items-center justify-between border-b border-[#D8E0EB] pb-4">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`rounded-full px-3 py-1 ${
                step === 1
                  ? "bg-[#0B2348] text-white"
                  : "bg-[#F2F5F9] text-[#0B2348]"
              }`}
            >
              1. Contact &amp; Service
            </button>
            <span className="text-[#4E5968]" aria-hidden="true">
              →
            </span>
            <button
              type="button"
              onClick={() => {
                if (validateStep1()) setStep(2);
              }}
              className={`rounded-full px-3 py-1 ${
                step === 2
                  ? "bg-[#0B2348] text-white"
                  : "bg-[#F2F5F9] text-[#4E5968]"
              }`}
            >
              2. Cargo &amp; Route
            </button>
          </div>
          <span className="text-xs font-medium text-[#4E5968]">Step {step} of 2</span>
        </div>

        {/* Accessible Error Summary */}
        {(submitError || errorList.length > 0) && (
          <div
            ref={errorSummaryRef}
            tabIndex={-1}
            role="alert"
            className="mb-6 rounded-lg border border-[#FECDCA] bg-[#FEF3F2] p-4 text-sm text-[#8A1C13]"
          >
            <div className="flex items-start gap-2 font-semibold">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submitError ?? "Please fix the errors below:"}</span>
            </div>
            {errorList.length > 0 ? (
              <ul className="mt-2 list-disc pl-6">
                {errorList.map((err, i) => (
                  <li key={`${err.field}-${i}`}>{err.msg}</li>
                ))}
              </ul>
            ) : null}
          </div>
        )}

        {/* Honeypot anti-bot field (hidden from assistive tech & users) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Leave blank</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
          />
        </div>

        {/* Step 1: Contact & Service */}
        <div className={step === 1 ? "space-y-5" : "hidden lg:block lg:space-y-5"}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="block text-sm font-semibold text-[#0B2348]">
                Full Name <span className="text-[#B42318]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={form.fullName}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, fullName: e.target.value }));
                }}
                aria-invalid={Boolean(fieldErrors.fullName)}
                className={inputClass}
              />
              {fieldErrors.fullName?.[0] ? (
                <p className="mt-1 text-xs font-medium text-[#B42318]">
                  {fieldErrors.fullName[0]}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="companyName" className="block text-sm font-semibold text-[#0B2348]">
                Company Name (optional)
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                autoComplete="organization"
                value={form.companyName}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, companyName: e.target.value }));
                }}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-[#0B2348]">
                Phone Number (Kenya +254 or local 07...) <span className="text-[#B42318]">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="e.g. 0797577032 or +254797577032"
                required
                value={form.phone}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, phone: e.target.value }));
                }}
                aria-invalid={Boolean(fieldErrors.phone)}
                className={inputClass}
              />
              {fieldErrors.phone?.[0] ? (
                <p className="mt-1 text-xs font-medium text-[#B42318]">{fieldErrors.phone[0]}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-[#0B2348]">
                Email Address (recommended)
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@company.co.ke"
                value={form.email}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, email: e.target.value }));
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                className={inputClass}
              />
              {fieldErrors.email?.[0] ? (
                <p className="mt-1 text-xs font-medium text-[#B42318]">{fieldErrors.email[0]}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="serviceType" className="block text-sm font-semibold text-[#0B2348]">
                Service Required <span className="text-[#B42318]">*</span>
              </label>
              <select
                id="serviceType"
                name="serviceType"
                value={form.serviceType}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, serviceType: e.target.value as ServiceType }));
                }}
                className={inputClass}
              >
                {SERVICE_TYPES.filter(
                  (s) => s !== "EXPORT_FORWARDING" || config.enableExportPage
                ).map((type) => (
                  <option key={type} value={type}>
                    {SERVICE_TYPE_LABELS[type]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tradeDirection" className="block text-sm font-semibold text-[#0B2348]">
                Shipment Direction
              </label>
              <select
                id="tradeDirection"
                name="tradeDirection"
                value={form.tradeDirection}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, tradeDirection: e.target.value as TradeDirection }));
                }}
                className={inputClass}
              >
                {TRADE_DIRECTIONS.map((dir) => (
                  <option key={dir} value={dir}>
                    {dir.charAt(0) + dir.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 lg:hidden">
            <button
              type="button"
              onClick={() => {
                if (validateStep1()) setStep(2);
              }}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#0B2348] px-6 py-3 text-base font-semibold text-white"
            >
              Continue to Cargo &amp; Route Details →
            </button>
          </div>
        </div>

        {/* Step 2: Cargo, Route & Consent */}
        <div className={step === 2 ? "space-y-5" : "hidden lg:mt-6 lg:block lg:space-y-5 lg:border-t lg:border-[#D8E0EB] lg:pt-6"}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cargoType" className="block text-sm font-semibold text-[#0B2348]">
                Cargo Category
              </label>
              <select
                id="cargoType"
                name="cargoType"
                value={form.cargoType}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, cargoType: e.target.value as CargoType }));
                }}
                className={inputClass}
              >
                {CARGO_TYPES.map((ct) => (
                  <option key={ct} value={ct}>
                    {CARGO_TYPE_LABELS[ct]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="mode" className="block text-sm font-semibold text-[#0B2348]">
                Transport Mode (if known)
              </label>
              <select
                id="mode"
                name="mode"
                value={form.mode}
                onChange={(e) => {
                  markStarted();
                  setForm((p) => ({ ...p, mode: e.target.value as TransportMode }));
                }}
                className={inputClass}
              >
                {TRANSPORT_MODES.map((m) => (
                  <option key={m} value={m}>
                    {m === "NOT_SURE" ? "Not sure" : m.charAt(0) + m.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cargoDescription" className="block text-sm font-semibold text-[#0B2348]">
              Cargo Description <span className="text-[#B42318]">*</span>
            </label>
            <p className="mt-0.5 text-xs text-[#4E5968]">
              Brief summary of the goods (no passwords or sensitive banking details).
            </p>
            <input
              id="cargoDescription"
              name="cargoDescription"
              type="text"
              placeholder="e.g. 1x 40ft container of solar panels / 500 kg machinery spares"
              required
              value={form.cargoDescription}
              onChange={(e) => {
                markStarted();
                setForm((p) => ({ ...p, cargoDescription: e.target.value }));
              }}
              aria-invalid={Boolean(fieldErrors.cargoDescription)}
              className={inputClass}
            />
            {fieldErrors.cargoDescription?.[0] ? (
              <p className="mt-1 text-xs font-medium text-[#B42318]">
                {fieldErrors.cargoDescription[0]}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="origin" className="block text-sm font-semibold text-[#0B2348]">
                Origin Country / Port
              </label>
              <input
                id="origin"
                name="origin"
                type="text"
                placeholder="e.g. Shanghai, China (or Not yet confirmed)"
                value={form.origin}
                onChange={(e) => setForm((p) => ({ ...p, origin: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="destination" className="block text-sm font-semibold text-[#0B2348]">
                Destination (Kenya / Region)
              </label>
              <input
                id="destination"
                name="destination"
                type="text"
                placeholder="e.g. Mombasa, Kenya (or Not yet confirmed)"
                value={form.destination}
                onChange={(e) => setForm((p) => ({ ...p, destination: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="volume" className="block text-sm font-semibold text-[#0B2348]">
                Approximate Volume / Containers (optional)
              </label>
              <input
                id="volume"
                name="volume"
                type="text"
                placeholder="e.g. 1x 20ft FCL, 12 CBM, or 8 cartons"
                value={form.volume}
                onChange={(e) => setForm((p) => ({ ...p, volume: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="expectedDate" className="block text-sm font-semibold text-[#0B2348]">
                Shipment Status / Expected Arrival (optional)
              </label>
              <input
                id="expectedDate"
                name="expectedDate"
                type="text"
                placeholder="e.g. Vessel arriving 20 Dec / Planning next month"
                value={form.expectedDate}
                onChange={(e) => setForm((p) => ({ ...p, expectedDate: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-[#0B2348]">
              Documents Currently Available (optional)
            </legend>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {DOCUMENT_OPTIONS.map((doc) => (
                <label
                  key={doc}
                  className="flex cursor-pointer items-center gap-2.5 rounded-md border border-[#D8E0EB] px-3 py-2 text-sm hover:bg-[#F2F5F9]"
                >
                  <input
                    type="checkbox"
                    checked={form.documentsAvailable.includes(doc)}
                    onChange={() => toggleDocument(doc)}
                    className="h-4 w-4 rounded border-[#B9C5D6] text-[#0B2348]"
                  />
                  <span>{doc}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-[#0B2348]">
              Additional Details (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              maxLength={1500}
              placeholder="Share any questions or special handling context. Do not submit passwords or confidential banking credentials."
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
              className={inputClass}
            />
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-[#202A36]">
              <input
                type="checkbox"
                checked={form.privacyAccepted}
                onChange={(e) => setForm((p) => ({ ...p, privacyAccepted: e.target.checked }))}
                className="mt-1 h-4 w-4 rounded border-[#B9C5D6] text-[#0B2348]"
              />
              <span>
                I acknowledge that SAM KN CARGO will process my contact and shipment enquiry details
                in accordance with the{" "}
                <Link href="/privacy-policy" className="font-semibold text-[#0B2348] underline">
                  Privacy Policy
                </Link>
                . <span className="text-[#B42318]">*</span>
              </span>
            </label>
            {fieldErrors.privacyAccepted?.[0] ? (
              <p className="mt-1 text-xs font-medium text-[#B42318]">
                {fieldErrors.privacyAccepted[0]}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#D8E0EB] px-5 py-3 text-sm font-semibold text-[#0B2348] lg:hidden"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-md bg-[#F2A900] px-6 py-3 text-base font-semibold text-[#0B2348] shadow-sm transition-colors hover:bg-[#D99600] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting Enquiry..." : "Request My Quote"}
            </button>
          </div>
        </div>
      </form>

      {/* Side Conversion Help Panel */}
      <aside className="space-y-6">
        <div className="rounded-xl border border-[#D8E0EB] bg-[#F2F5F9] p-6">
          <h2 className="text-lg font-bold text-[#0B2348]">Prefer to Speak Directly?</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
            If your shipment is already at Mombasa Port or you want to verify what details to send
            first, reach our team directly.
          </p>

          <div className="mt-4 space-y-3">
            <a
              href={`tel:${config.phoneHref}`}
              onClick={() => trackEvent("phone_click", { location: "quote_sidebar" })}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#0B2348] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#071A35]"
            >
              <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
              Call {config.phoneDisplay}
            </a>

            {config.enableWhatsApp ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "quote_sidebar" })}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-[#176B45] bg-white px-4 py-2.5 text-sm font-semibold text-[#176B45] hover:bg-[#ECFDF3]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            ) : null}
          </div>
        </div>

        <div className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#0B2348]">What Happens After Submission</h2>
          <ol className="mt-4 divide-y divide-[#EEF2F7] border-t border-[#EEF2F7] text-sm text-[#202A36]">
            <li className="flex items-baseline gap-3 py-2.5">
              <span className="font-mono text-xs font-bold text-[#F2A900]">01</span>
              <span>You receive a unique enquiry reference immediately on screen.</span>
            </li>
            <li className="flex items-baseline gap-3 py-2.5">
              <span className="font-mono text-xs font-bold text-[#F2A900]">02</span>
              <span>Our team reviews your cargo description, mode, and documents available.</span>
            </li>
            <li className="flex items-baseline gap-3 py-2.5">
              <span className="font-mono text-xs font-bold text-[#F2A900]">03</span>
              <span>We contact you to clarify any missing inputs and outline scope and next steps.</span>
            </li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
