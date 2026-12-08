export const NAIROBI_TIMEZONE = "Africa/Nairobi";

/**
 * Normalizes a Kenyan or international phone number without silently rejecting
 * legitimate local formats (e.g., 0797577032, 0112345678, +254797577032, 254797577032).
 */
export function normalizePhoneNumber(raw: string): string {
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");
  if (/^0[17]\d{8}$/.test(cleaned)) {
    return `+254${cleaned.slice(1)}`;
  }
  if (/^254[17]\d{8}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  return cleaned;
}

/**
 * Validates that a phone input looks like a plausible Kenyan local/E.164 or international phone number.
 */
export function isValidPhoneNumber(raw: string): boolean {
  const cleaned = raw.trim().replace(/[\s\-().]/g, "");
  if (/^0[17]\d{8}$/.test(cleaned)) return true;
  if (/^\+?254[17]\d{8}$/.test(cleaned)) return true;
  return /^\+?[1-9]\d{6,14}$/.test(cleaned);
}

/**
 * Generates a non-sequential, human-readable public reference (e.g., SKN-2026-8F4A2C).
 * Uses Web Crypto API so @samkn/shared works in both Node.js and browser bundles.
 */
export function generatePublicReference(prefix = "SKN"): string {
  const year = new Date().getUTCFullYear();
  const bytes = new Uint8Array(3);
  globalThis.crypto.getRandomValues(bytes);
  const randomHex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
  return `${prefix}-${year}-${randomHex}`;
}

/**
 * Formats a UTC Date/ISO string for display in East Africa Time (Africa/Nairobi).
 */
export function formatNairobiDateTime(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return new Intl.DateTimeFormat("en-KE", {
    timeZone: NAIROBI_TIMEZONE,
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

/**
 * Formats a WhatsApp click-to-chat deep link using international digits without '+'.
 */
export function buildWhatsAppUrl(internationalDigits: string, message: string): string {
  const digits = internationalDigits.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}
