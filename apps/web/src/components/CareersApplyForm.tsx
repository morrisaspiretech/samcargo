"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CreateCareerApplicationSchema } from "@samkn/contracts";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { apiUrl } from "@/lib/api-url";

const OPEN_POSITIONS = [
  "Clearing & Forwarding Manager",
  "Operations Manager",
  "Customs Clearance Officer",
  "Documentation Officer",
  "Accounts Assistant",
  "Customer Service / Admin Officer",
];

export function CareersApplyForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [positionTitle, setPositionTitle] = useState(OPEN_POSITIONS[0]!);
  const [coverNote, setCoverNote] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;

    const parsed = CreateCareerApplicationSchema.safeParse({
      fullName,
      phone,
      email,
      positionTitle,
      coverNote,
      privacyAccepted,
      website,
    });

    if (!parsed.success) {
      const firstErr = Object.values(parsed.error.flatten().fieldErrors).flat()[0];
      setError(firstErr ?? "Please review all required fields.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(apiUrl("/api/v1/careers/apply"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as {
        publicReference?: string;
        error?: string;
      };
      if (!res.ok) {
        const fallbackNote =
          res.status === 404 || res.status === 405
            ? "Online career submissions require our backend API service. Please call 0797577032 for recruitment enquiries."
            : "Could not submit application.";
        setError(body.error ?? fallbackNote);
        return;
      }
      setSubmittedRef(body.publicReference ?? "APP-RECEIVED");
    } catch {
      setError("Network error while submitting your application.");
    } finally {
      setLoading(false);
    }
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#176B45]/30 bg-[#ECFDF3] p-6 text-[#202A36]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#176B45]" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-bold text-[#0B2348]">Application Submitted</h3>
            <p className="mt-1 text-sm">
              Reference: <strong className="font-mono">{submittedRef}</strong>. Thank you for your
              interest in SAM KN CARGO. Only shortlisted candidates will be contacted.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 block w-full rounded-md border border-[#B9C5D6] bg-white px-3.5 py-2.5 text-base text-[#202A36] focus:border-[#0B2348] focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-[#FECDCA] bg-[#FEF3F2] p-3 text-sm text-[#8A1C13]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="app-name" className="block text-sm font-semibold text-[#0B2348]">
            Full Name <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="app-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="app-phone" className="block text-sm font-semibold text-[#0B2348]">
            Phone Number <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="app-phone"
            type="tel"
            placeholder="07..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="app-email" className="block text-sm font-semibold text-[#0B2348]">
            Email Address <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="app-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="app-position" className="block text-sm font-semibold text-[#0B2348]">
            Position Applied For <span className="text-[#B42318]">*</span>
          </label>
          <select
            id="app-position"
            value={positionTitle}
            onChange={(e) => setPositionTitle(e.target.value)}
            className={inputClass}
          >
            {OPEN_POSITIONS.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="app-note" className="block text-sm font-semibold text-[#0B2348]">
          Experience Summary <span className="text-[#B42318]">*</span>
        </label>
        <textarea
          id="app-note"
          rows={4}
          placeholder="Briefly outline your clearing, forwarding, documentation, or logistics background in Mombasa/Kenya."
          value={coverNote}
          onChange={(e) => setCoverNote(e.target.value)}
          className={inputClass}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#202A36]">
        <input
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#B9C5D6]"
        />
        <span>
          I consent to SAM KN CARGO reviewing my application data in line with the{" "}
          <Link href="/privacy-policy" className="font-semibold text-[#0B2348] underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#0B2348] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#071A35] disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
