import type { FastifyInstance } from "fastify";
import { desc, eq, ilike, or, and, sql } from "drizzle-orm";
import {
  CreateCareerApplicationSchema,
  CreateContactSchema,
  CreateQuoteSchema,
  TrackingLookupSchema,
  type SiteSettingsPublic,
} from "@samkn/contracts";
import {
  articles,
  consentRecords,
  contactMessages,
  db,
  enquiries,
  enquiryEvents,
  faqs,
  jobApplications,
  shipmentTrackings,
  siteSettings,
} from "@samkn/database";
import { generatePublicReference, normalizePhoneNumber } from "@samkn/shared";
import type { createMailer } from "@samkn/email";

export const DEFAULT_PUBLIC_SITE_SETTINGS: SiteSettingsPublic = {
  companyDisplayName: "SAM KN CARGO",
  legalEntityName: null,
  tagline: "Moving Cargo, Connecting Businesses",
  locationLabel: "Mombasa, Kenya",
  officeAddress: null,
  officeHours: null,
  phoneDisplay: "0797577032",
  phoneHref: "+254797577032",
  whatsappInternational: "254797577032",
  emailAddress: null,
  customsRoleStatement:
    "SAM KN CARGO coordinates customs clearance documentation and port release processes in Mombasa. Formal customs agent licence details are pending owner verification prior to publication.",
  customsLicenceVerified: false,
  transportOwnershipMode: "UNSPECIFIED",
  enableWhatsApp: false,
  enablePublicTracking: false,
  enableExportPage: false,
  enableModePages: false,
  enableMapEmbed: false,
  enableTestimonials: false,
  enableCareersForm: true,
  privacyContactEmail: null,
  responseExpectationNote:
    "Thank you. Our team will review your shipment details and advise on the next steps.",
};

export async function getEffectiveSiteSettings(): Promise<SiteSettingsPublic> {
  try {
    const row = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.id, "default"),
    });
    if (!row) return DEFAULT_PUBLIC_SITE_SETTINGS;
    return {
      companyDisplayName: row.companyDisplayName,
      legalEntityName: row.legalEntityName ?? null,
      tagline: row.tagline,
      locationLabel: row.locationLabel,
      officeAddress: row.officeAddress ?? null,
      officeHours: row.officeHours ?? null,
      phoneDisplay: row.phoneDisplay,
      phoneHref: row.phoneHref,
      whatsappInternational: row.whatsappInternational,
      emailAddress: row.emailAddress ?? null,
      customsRoleStatement: row.customsRoleStatement,
      customsLicenceVerified: row.customsLicenceVerified,
      transportOwnershipMode:
        row.transportOwnershipMode as SiteSettingsPublic["transportOwnershipMode"],
      enableWhatsApp: row.enableWhatsApp,
      enablePublicTracking: row.enablePublicTracking,
      enableExportPage: row.enableExportPage,
      enableModePages: row.enableModePages,
      enableMapEmbed: row.enableMapEmbed,
      enableTestimonials: row.enableTestimonials,
      enableCareersForm: row.enableCareersForm,
      privacyContactEmail: row.privacyContactEmail ?? null,
      responseExpectationNote: row.responseExpectationNote,
    };
  } catch {
    return DEFAULT_PUBLIC_SITE_SETTINGS;
  }
}

export async function registerPublicRoutes(
  app: FastifyInstance,
  mailer: ReturnType<typeof createMailer>
) {
  app.get("/api/v1/health", async (_request, reply) => {
    try {
      await db.execute(sql`SELECT 1`);
      return { status: "ok", database: "connected", timestamp: new Date().toISOString() };
    } catch {
      return reply.code(503).send({
        status: "degraded",
        database: "unreachable",
        timestamp: new Date().toISOString(),
      });
    }
  });

  app.get("/api/v1/public/config", async () => {
    return getEffectiveSiteSettings();
  });

  app.get("/api/v1/public/articles", async () => {
    try {
      const rows = await db
        .select({
          id: articles.id,
          slug: articles.slug,
          title: articles.title,
          excerpt: articles.excerpt,
          authorName: articles.authorName,
          reviewerName: articles.reviewerName,
          publishedAt: articles.publishedAt,
          updatedAt: articles.updatedAt,
        })
        .from(articles)
        .where(eq(articles.status, "PUBLISHED"))
        .orderBy(desc(articles.publishedAt));

      return { items: rows };
    } catch {
      return { items: [] };
    }
  });

  app.get<{ Params: { slug: string } }>("/api/v1/public/articles/:slug", async (request, reply) => {
    try {
      const row = await db.query.articles.findFirst({
        where: and(eq(articles.slug, request.params.slug), eq(articles.status, "PUBLISHED")),
      });
      if (!row) {
        return reply.code(404).send({ error: "Article not found." });
      }
      return row;
    } catch {
      return reply.code(404).send({ error: "Article not found." });
    }
  });

  app.get("/api/v1/public/faqs", async () => {
    try {
      const rows = await db
        .select({
          id: faqs.id,
          question: faqs.question,
          answer: faqs.answer,
          category: faqs.category,
          reviewedAt: faqs.reviewedAt,
        })
        .from(faqs)
        .where(eq(faqs.status, "PUBLISHED"))
        .orderBy(faqs.sortOrder);

      return { items: rows };
    } catch {
      return { items: [] };
    }
  });

  app.post(
    "/api/v1/quotes",
    {
      config: {
        rateLimit: {
          max: 10,
          timeWindow: "1 minute",
        },
      },
    },
    async (request, reply) => {
      const parsed = CreateQuoteSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }

      const data = parsed.data;
      const normalizedPhone = normalizePhoneNumber(data.phone);
      const publicReference = generatePublicReference("SKN");

      const created = await db.transaction(async (tx) => {
        const [inserted] = await tx
          .insert(enquiries)
          .values({
            publicReference,
            fullName: data.fullName,
            companyName: data.companyName,
            phone: normalizedPhone,
            email: data.email ?? "",
            serviceType: data.serviceType,
            tradeDirection: data.tradeDirection,
            cargoType: data.cargoType,
            cargoDescription: data.cargoDescription,
            origin: data.origin || "Not yet confirmed",
            destination: data.destination || "Not yet confirmed",
            mode: data.mode,
            volume: data.volume,
            expectedDate: data.expectedDate,
            documentsAvailable: data.documentsAvailable,
            message: data.message,
            howDidYouHear: data.howDidYouHear,
            source: data.source,
            status: "NEW",
          })
          .returning();

        if (!inserted) {
          throw new Error("Failed to insert enquiry");
        }

        await tx.insert(enquiryEvents).values({
          enquiryId: inserted.id,
          eventType: "ENQUIRY_CREATED",
          previousStatus: null,
          newStatus: "NEW",
          metadata: { source: data.source },
        });

        await tx.insert(consentRecords).values({
          subjectContact: data.email || normalizedPhone,
          purpose: "quote_enquiry_processing",
          policyVersion: "2026-12-v1",
          source: data.source,
        });

        return inserted;
      });

      // Dispatch email after DB commit so email outages never lose a lead
      try {
        await mailer.sendQuoteLeadNotification({
          publicReference,
          fullName: data.fullName,
          companyName: data.companyName,
          phone: normalizedPhone,
          email: data.email ?? "",
          serviceType: data.serviceType,
          cargoType: data.cargoType,
          cargoDescription: data.cargoDescription,
          origin: data.origin || "Not yet confirmed",
          destination: data.destination || "Not yet confirmed",
          mode: data.mode,
          volume: data.volume,
          expectedDate: data.expectedDate,
          message: data.message,
        });

        if (data.email) {
          await mailer.sendQuoteClientAcknowledgement({
            publicReference,
            fullName: data.fullName,
            companyName: data.companyName,
            phone: normalizedPhone,
            email: data.email,
            serviceType: data.serviceType,
            cargoType: data.cargoType,
            cargoDescription: data.cargoDescription,
            origin: data.origin || "Not yet confirmed",
            destination: data.destination || "Not yet confirmed",
            mode: data.mode,
            volume: data.volume,
            expectedDate: data.expectedDate,
            message: data.message,
          });
        }

        await db
          .update(enquiries)
          .set({ notificationStatus: "SENT", updatedAt: new Date() })
          .where(eq(enquiries.id, created.id));
      } catch (err) {
        const message = err instanceof Error ? err.message : "Email dispatch failed";
        request.log.error({ err, publicReference }, "Quote email notification failed");
        await db
          .update(enquiries)
          .set({
            notificationStatus: "FAILED",
            notificationError: message.slice(0, 500),
            updatedAt: new Date(),
          })
          .where(eq(enquiries.id, created.id));
      }

      const settings = await getEffectiveSiteSettings();
      return reply.code(201).send({
        publicReference,
        message: settings.responseExpectationNote,
      });
    }
  );

  app.post(
    "/api/v1/contact",
    {
      config: {
        rateLimit: {
          max: 10,
          timeWindow: "1 minute",
        },
      },
    },
    async (request, reply) => {
      const parsed = CreateContactSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }

      const data = parsed.data;
      const normalizedPhone = normalizePhoneNumber(data.phone);
      const publicReference = generatePublicReference("MSG");

      await db.transaction(async (tx) => {
        await tx.insert(contactMessages).values({
          publicReference,
          name: data.name,
          phone: normalizedPhone,
          email: data.email ?? "",
          enquiryType: data.enquiryType,
          message: data.message,
        });

        await tx.insert(consentRecords).values({
          subjectContact: data.email || normalizedPhone,
          purpose: "contact_enquiry_processing",
          policyVersion: "2026-12-v1",
          source: "website_contact_form",
        });
      });

      try {
        await mailer.sendContactLeadNotification({
          publicReference,
          name: data.name,
          phone: normalizedPhone,
          email: data.email ?? "",
          enquiryType: data.enquiryType,
          message: data.message,
        });
      } catch (err) {
        request.log.error({ err, publicReference }, "Contact email notification failed");
      }

      return reply.code(201).send({
        publicReference,
        message: "Thank you. Your message has been recorded for our Mombasa team.",
      });
    }
  );

  app.post(
    "/api/v1/tracking/lookup",
    {
      config: {
        rateLimit: {
          max: 20,
          timeWindow: "1 minute",
        },
      },
    },
    async (request, reply) => {
      const settings = await getEffectiveSiteSettings();
      if (!settings.enablePublicTracking) {
        return reply.code(403).send({
          error:
            "Public shipment tracking is pending operational activation. Please call 0797577032 for shipment updates.",
        });
      }

      const parsed = TrackingLookupSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: "Please enter a valid reference or Bill of Lading number.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }

      const ref = parsed.data.referenceNumber;
      const row = await db.query.shipmentTrackings.findFirst({
        where: and(
          eq(shipmentTrackings.isPublicVisible, true),
          or(
            ilike(shipmentTrackings.referenceNumber, ref),
            ilike(shipmentTrackings.billOfLading, ref)
          )
        ),
      });

      if (!row) {
        return reply.code(404).send({
          error: "No matching shipment record was found for that reference number.",
        });
      }

      return {
        referenceNumber: row.referenceNumber,
        billOfLading: row.billOfLading || null,
        currentStatus: row.currentStatus,
        statusHistory: row.statusHistory,
        notes: row.notes,
        lastUpdatedAt: row.lastUpdatedAt,
      };
    }
  );

  app.post(
    "/api/v1/careers/apply",
    {
      config: {
        rateLimit: {
          max: 5,
          timeWindow: "1 minute",
        },
      },
    },
    async (request, reply) => {
      const settings = await getEffectiveSiteSettings();
      if (!settings.enableCareersForm) {
        return reply.code(403).send({ error: "Online applications are currently closed." });
      }

      const parsed = CreateCareerApplicationSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }

      const data = parsed.data;
      const publicReference = generatePublicReference("APP");
      const normalizedPhone = normalizePhoneNumber(data.phone);

      await db.transaction(async (tx) => {
        await tx.insert(jobApplications).values({
          publicReference,
          fullName: data.fullName,
          phone: normalizedPhone,
          email: data.email,
          positionTitle: data.positionTitle,
          coverNote: data.coverNote,
        });

        await tx.insert(consentRecords).values({
          subjectContact: data.email,
          purpose: "recruitment_application",
          policyVersion: "2026-12-v1",
          source: "website_careers_form",
        });
      });

      return reply.code(201).send({
        publicReference,
        message:
          "Thank you for applying. Only shortlisted candidates will be contacted.",
      });
    }
  );
}
