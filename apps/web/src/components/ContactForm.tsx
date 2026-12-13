"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CreateContactSchema, type SiteSettingsPublic } from "@samkn/contracts";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { apiUrl } from "@/lib/api-url";

export function ContactForm({ config }: { config: SiteSettingsPublic }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [website, setWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const parsed = CreateContactSchema.safeParse({
      name,
      phone,
      email,
      enquiryType,
      message,
      privacyAccepted,
      website,
    });

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors as Record<string, string[]>);
      setError("Please review the highlighted fields.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch(apiUrl("/api/v1/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as {
        publicReference?: string;
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!res.ok) {
        if (body.fieldErrors) setFieldErrors(body.fieldErrors);
        const fallbackNote =
          res.status === 404 || res.status === 405
            ? `Online contact forms require our backend API service. Please call ${config.phoneDisplay} or use WhatsApp for Mombasa assistance.`
            : `Unable to send message. Please call ${config.phoneDisplay}.`;
        setError(body.error ?? fallbackNote);
        return;
      }

      setSubmittedRef(body.publicReference ?? "MSG-RECEIVED");
    } catch {
      setError(`Network error. Please try again or call ${config.phoneDisplay}.`);
    } finally {
      setIsSubmitting(false);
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
            <h3 className="text-lg font-bold text-[#0B2348]">Message Received</h3>
            <p className="mt-1 text-sm">
              Thank you. Your message reference is{" "}
              <strong className="font-mono">{submittedRef}</strong>. Our Mombasa team will review
              and respond.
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
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0B2348]">
            Full Name <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.name?.[0] ? (
            <p className="mt-1 text-xs text-[#B42318]">{fieldErrors.name[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0B2348]">
            Phone Number <span className="text-[#B42318]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="0797577032"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
          {fieldErrors.phone?.[0] ? (
            <p className="mt-1 text-xs text-[#B42318]">{fieldErrors.phone[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[#0B2348]">
            Email (optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="contact-type" className="block text-sm font-semibold text-[#0B2348]">
            Enquiry Type
          </label>
          <select
            id="contact-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className={inputClass}
          >
            <option value="General Enquiry">General Enquiry</option>
            <option value="Documentation Question">Documentation Question</option>
            <option value="Business Consultation">Business Consultation</option>
            <option value="Existing Shipment Follow-up">Existing Shipment Follow-up</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#0B2348]">
          Message <span className="text-[#B42318]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
        {fieldErrors.message?.[0] ? (
          <p className="mt-1 text-xs text-[#B42318]">{fieldErrors.message[0]}</p>
        ) : null}
      </div>

      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[#202A36]">
        <input
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-[#B9C5D6]"
        />
        <span>
          I have read and accept the{" "}
          <Link href="/privacy-policy" className="font-semibold text-[#0B2348] underline">
            Privacy Policy
          </Link>
          . <span className="text-[#B42318]">*</span>
        </span>
      </label>
      {fieldErrors.privacyAccepted?.[0] ? (
        <p className="text-xs text-[#B42318]">{fieldErrors.privacyAccepted[0]}</p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-[#0B2348] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#071A35] disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
