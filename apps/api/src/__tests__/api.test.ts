import { describe, expect, it, vi } from "vitest";
import crypto from "node:crypto";
import { CreateQuoteSchema, TrackingLookupSchema } from "@samkn/contracts";
import { escapeCsvCell } from "../audit.js";
import { verifyPassword } from "../auth.js";

// Mock @samkn/database so Fastify HTTP boundary tests run cleanly without requiring a live PostgreSQL instance
vi.mock("@samkn/database", async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;
  return {
    ...actual,
    db: {
      execute: vi.fn().mockResolvedValue([{ "?column?": 1 }]),
      query: {
        siteSettings: {
          findFirst: vi.fn().mockResolvedValue(null),
        },
        users: {
          findFirst: vi.fn().mockResolvedValue(null),
        },
      },
      select: vi.fn(() => ({
        from: vi.fn(() => ({
          innerJoin: vi.fn(() => ({
            where: vi.fn(() => ({
              limit: vi.fn().mockResolvedValue([]),
            })),
          })),
        })),
      })),
      insert: vi.fn(() => ({
        values: vi.fn().mockResolvedValue([]),
      })),
    },
  };
});

import { buildApp } from "../app.js";

describe("CSV escaping and password verification", () => {
  it("neutralizes formula injection and escapes quotes/commas", () => {
    expect(escapeCsvCell("=CMD('calc')")).toBe("'=CMD('calc')");
    expect(escapeCsvCell('Mombasa, "Port"')).toBe('"Mombasa, ""Port"""');
    expect(escapeCsvCell(null)).toBe("");
  });

  it("verifies scrypt password hashes safely", () => {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync("SecretPass123!", salt, 64).toString("hex");
    const stored = `${salt}:${hash}`;
    expect(verifyPassword("SecretPass123!", stored)).toBe(true);
    expect(verifyPassword("WrongPass!", stored)).toBe(false);
    expect(verifyPassword("SecretPass123!", "malformed")).toBe(false);
  });
});

describe("Contract validation rules", () => {
  it("accepts legitimate Kenyan local phone numbers and requires privacy consent", () => {
    const valid = CreateQuoteSchema.safeParse({
      fullName: "Amina Hassan",
      phone: "0797577032",
      serviceType: "CUSTOMS_CLEARING",
      cargoDescription: "20ft container of commercial hardware",
      privacyAccepted: true,
    });
    expect(valid.success).toBe(true);

    const missingConsent = CreateQuoteSchema.safeParse({
      fullName: "Amina Hassan",
      phone: "0797577032",
      serviceType: "CUSTOMS_CLEARING",
      cargoDescription: "20ft container of commercial hardware",
      privacyAccepted: false,
    });
    expect(missingConsent.success).toBe(false);
  });

  it("rejects honeypot bot submissions", () => {
    const bot = CreateQuoteSchema.safeParse({
      fullName: "Bot User",
      phone: "0797577032",
      serviceType: "CUSTOMS_CLEARING",
      cargoDescription: "Test",
      privacyAccepted: true,
      website: "http://spam.example",
    });
    expect(bot.success).toBe(false);
  });

  it("validates tracking reference length", () => {
    expect(TrackingLookupSchema.safeParse({ referenceNumber: "ab" }).success).toBe(false);
    expect(TrackingLookupSchema.safeParse({ referenceNumber: "SKN-2026-AB12" }).success).toBe(true);
  });
});

describe("Fastify API security and verification gates", () => {
  it("returns 200 on health and safe unverified defaults on /api/v1/public/config", async () => {
    const app = await buildApp({ nodeEnv: "test" });
    const health = await app.inject({ method: "GET", url: "/api/v1/health" });
    expect(health.statusCode).toBe(200);

    const configRes = await app.inject({ method: "GET", url: "/api/v1/public/config" });
    expect(configRes.statusCode).toBe(200);
    const configBody = configRes.json();
    expect(configBody.companyDisplayName).toBe("SAM KN CARGO");
    expect(configBody.phoneDisplay).toBe("0797577032");
    expect(configBody.enablePublicTracking).toBe(false);
    expect(configBody.enableWhatsApp).toBe(false);
    expect(configBody.customsLicenceVerified).toBe(false);
    await app.close();
  });

  it("blocks unauthenticated access to /api/v1/admin/* with 401", async () => {
    const app = await buildApp({ nodeEnv: "test" });
    const res = await app.inject({ method: "GET", url: "/api/v1/admin/enquiries" });
    expect(res.statusCode).toBe(401);
    await app.close();
  });

  it("gates public tracking lookup with 403 while enablePublicTracking is false", async () => {
    const app = await buildApp({ nodeEnv: "test" });
    const res = await app.inject({
      method: "POST",
      url: "/api/v1/tracking/lookup",
      payload: { referenceNumber: "SKN-2026-1234" },
    });
    expect(res.statusCode).toBe(403);
    await app.close();
  });

  it("returns 400 with fieldErrors on invalid quote payload", async () => {
    const app = await buildApp({ nodeEnv: "test" });
    const res = await app.inject({
      method: "POST",
      url: "/api/v1/quotes",
      payload: { fullName: "A", phone: "12" },
    });
    expect(res.statusCode).toBe(400);
    expect(res.json().fieldErrors).toBeTruthy();
    await app.close();
  });
});
