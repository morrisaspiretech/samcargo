import { describe, expect, it } from "vitest";
import {
  buildWhatsAppUrl,
  generatePublicReference,
  isValidPhoneNumber,
  normalizePhoneNumber,
} from "./index.js";

describe("shared phone and reference utilities", () => {
  it("normalizes Kenyan local formats without rejecting them", () => {
    expect(isValidPhoneNumber("0797577032")).toBe(true);
    expect(normalizePhoneNumber("0797577032")).toBe("+254797577032");
    expect(normalizePhoneNumber("0797 577 032")).toBe("+254797577032");
    expect(normalizePhoneNumber("+254797577032")).toBe("+254797577032");
    expect(normalizePhoneNumber("254797577032")).toBe("+254797577032");
  });

  it("rejects obviously invalid short strings", () => {
    expect(isValidPhoneNumber("123")).toBe(false);
    expect(isValidPhoneNumber("abc")).toBe(false);
  });

  it("generates non-sequential public reference codes", () => {
    const ref1 = generatePublicReference("SKN");
    const ref2 = generatePublicReference("SKN");
    expect(ref1).toMatch(/^SKN-\d{4}-[0-9A-F]{6}$/);
    expect(ref1).not.toBe(ref2);
  });

  it("builds valid WhatsApp deep links", () => {
    const url = buildWhatsAppUrl("+254797577032", "Hello SAM KN CARGO");
    expect(url).toBe("https://wa.me/254797577032?text=Hello%20SAM%20KN%20CARGO");
  });
});
