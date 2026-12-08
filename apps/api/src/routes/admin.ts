import type { FastifyInstance } from "fastify";
import { and, desc, eq, gte, ilike, isNull, lte, or, sql } from "drizzle-orm";
import {
  AddEnquiryNoteSchema,
  CreateArticleSchema,
  CreateFaqSchema,
  CreateTrackingSchema,
  UpdateEnquirySchema,
  UpdateSiteSettingsSchema,
  UpdateTrackingSchema,
  type EnquiryStatus,
} from "@samkn/contracts";
import {
  articles,
  auditLogs,
  contactMessages,
  db,
  enquiries,
  enquiryEvents,
  enquiryNotes,
  faqs,
  shipmentTrackings,
  siteSettings,
  users,
} from "@samkn/database";
import { buildRequireAuth } from "../auth.js";
import { escapeCsvCell, recordAuditLog } from "../audit.js";

export async function registerAdminRoutes(
  app: FastifyInstance,
  params: { sessionSecret: string }
) {
  const requireAnyStaff = buildRequireAuth(params.sessionSecret);
  const requireOpsOrAdmin = buildRequireAuth(params.sessionSecret, ["ADMIN", "OPERATIONS"]);
  const requireAdminOnly = buildRequireAuth(params.sessionSecret, ["ADMIN"]);

  app.get("/api/v1/admin/dashboard", { preHandler: [requireAnyStaff] }, async () => {
    const now = new Date();
    const startOfToday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [todayRes, weekRes, monthRes, unassignedRes, overdueRes, failedEmailsRes] =
      await Promise.all([
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(enquiries)
          .where(gte(enquiries.createdAt, startOfToday)),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(enquiries)
          .where(gte(enquiries.createdAt, sevenDaysAgo)),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(enquiries)
          .where(gte(enquiries.createdAt, thirtyDaysAgo)),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(enquiries)
          .where(isNull(enquiries.assignedUserId)),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(enquiries)
          .where(
            and(
              lte(enquiries.nextFollowUpAt, now),
              sql`${enquiries.status} NOT IN ('WON', 'LOST', 'CLOSED_NOT_SERVICEABLE')`
            )
          ),
        db
          .select({ count: sql<number>`count(*)::int` })
          .from(enquiries)
          .where(eq(enquiries.notificationStatus, "FAILED")),
      ]);

    const byStatus = await db
      .select({
        status: enquiries.status,
        count: sql<number>`count(*)::int`,
      })
      .from(enquiries)
      .groupBy(enquiries.status);

    const byService = await db
      .select({
        serviceType: enquiries.serviceType,
        count: sql<number>`count(*)::int`,
      })
      .from(enquiries)
      .groupBy(enquiries.serviceType);

    const recentEvents = await db
      .select({
        id: enquiryEvents.id,
        enquiryId: enquiryEvents.enquiryId,
        eventType: enquiryEvents.eventType,
        previousStatus: enquiryEvents.previousStatus,
        newStatus: enquiryEvents.newStatus,
        createdAt: enquiryEvents.createdAt,
      })
      .from(enquiryEvents)
      .orderBy(desc(enquiryEvents.createdAt))
      .limit(12);

    return {
      counts: {
        today: todayRes[0]?.count ?? 0,
        last7Days: weekRes[0]?.count ?? 0,
        last30Days: monthRes[0]?.count ?? 0,
        unassigned: unassignedRes[0]?.count ?? 0,
        overdueFollowUps: overdueRes[0]?.count ?? 0,
      },
      byStatus,
      byService,
      recentEvents,
      systemHealth: {
        database: "ok",
        failedEmailNotifications: failedEmailsRes[0]?.count ?? 0,
      },
    };
  });

  app.get<{
    Querystring: { status?: string; serviceType?: string; q?: string; page?: string };
  }>("/api/v1/admin/enquiries", { preHandler: [requireAnyStaff] }, async (request) => {
    const page = Math.max(1, Number(request.query.page ?? 1));
    const pageSize = 20;
    const offset = (page - 1) * pageSize;

    const conditions = [];
    if (request.query.status) {
      conditions.push(eq(enquiries.status, request.query.status as EnquiryStatus));
    }
    if (request.query.serviceType) {
      conditions.push(sql`${enquiries.serviceType} = ${request.query.serviceType}`);
    }
    if (request.query.q) {
      const q = `%${request.query.q.trim()}%`;
      conditions.push(
        or(
          ilike(enquiries.publicReference, q),
          ilike(enquiries.fullName, q),
          ilike(enquiries.companyName, q),
          ilike(enquiries.phone, q),
          ilike(enquiries.cargoDescription, q)
        )
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [items, totalRes] = await Promise.all([
      db
        .select()
        .from(enquiries)
        .where(whereClause)
        .orderBy(desc(enquiries.createdAt))
        .limit(pageSize)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(enquiries)
        .where(whereClause),
    ]);

    return {
      items,
      page,
      pageSize,
      total: totalRes[0]?.count ?? 0,
    };
  });

  app.get(
    "/api/v1/admin/enquiries/export.csv",
    { preHandler: [requireOpsOrAdmin] },
    async (request, reply) => {
      const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(2000);

      await recordAuditLog({
        actorUserId: request.authUser?.id,
        action: "ENQUIRIES_CSV_EXPORTED",
        entityType: "enquiry",
        entityId: "bulk",
        requestId: request.id,
        safeMetadata: { count: rows.length },
      });

      const headers = [
        "Reference",
        "Status",
        "Full Name",
        "Company",
        "Phone",
        "Email",
        "Service",
        "Direction",
        "Cargo Type",
        "Cargo Description",
        "Origin",
        "Destination",
        "Mode",
        "Volume",
        "Created At (UTC)",
      ];

      const lines = [
        headers.map(escapeCsvCell).join(","),
        ...rows.map((r) =>
          [
            r.publicReference,
            r.status,
            r.fullName,
            r.companyName,
            r.phone,
            r.email,
            r.serviceType,
            r.tradeDirection,
            r.cargoType,
            r.cargoDescription,
            r.origin,
            r.destination,
            r.mode,
            r.volume,
            r.createdAt.toISOString(),
          ]
            .map(escapeCsvCell)
            .join(",")
        ),
      ];

      return reply
        .header("Content-Type", "text/csv; charset=utf-8")
        .header("Content-Disposition", 'attachment; filename="samkn-enquiries.csv"')
        .send(lines.join("\r\n"));
    }
  );

  app.get<{ Params: { id: string } }>(
    "/api/v1/admin/enquiries/:id",
    { preHandler: [requireAnyStaff] },
    async (request, reply) => {
      const enquiry = await db.query.enquiries.findFirst({
        where: eq(enquiries.id, request.params.id),
      });
      if (!enquiry) {
        return reply.code(404).send({ error: "Enquiry not found." });
      }

      const [notes, events, staffList] = await Promise.all([
        db
          .select({
            id: enquiryNotes.id,
            note: enquiryNotes.note,
            createdAt: enquiryNotes.createdAt,
            authorName: users.displayName,
          })
          .from(enquiryNotes)
          .innerJoin(users, eq(enquiryNotes.authorUserId, users.id))
          .where(eq(enquiryNotes.enquiryId, enquiry.id))
          .orderBy(desc(enquiryNotes.createdAt)),
        db
          .select()
          .from(enquiryEvents)
          .where(eq(enquiryEvents.enquiryId, enquiry.id))
          .orderBy(desc(enquiryEvents.createdAt)),
        db
          .select({
            id: users.id,
            displayName: users.displayName,
            role: users.role,
          })
          .from(users)
          .where(eq(users.isActive, true)),
      ]);

      return { enquiry, notes, events, staffList };
    }
  );

  app.patch<{ Params: { id: string } }>(
    "/api/v1/admin/enquiries/:id",
    { preHandler: [requireOpsOrAdmin] },
    async (request, reply) => {
      const parsed = UpdateEnquirySchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: "Invalid enquiry update.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
      }

      const existing = await db.query.enquiries.findFirst({
        where: eq(enquiries.id, request.params.id),
      });
      if (!existing) {
        return reply.code(404).send({ error: "Enquiry not found." });
      }

      const data = parsed.data;
      const updated = await db.transaction(async (tx) => {
        const [row] = await tx
          .update(enquiries)
          .set({
            ...(data.status !== undefined ? { status: data.status } : {}),
            ...(data.assignedUserId !== undefined
              ? { assignedUserId: data.assignedUserId }
              : {}),
            ...(data.nextFollowUpAt !== undefined
              ? {
                  nextFollowUpAt: data.nextFollowUpAt ? new Date(data.nextFollowUpAt) : null,
                }
              : {}),
            updatedAt: new Date(),
          })
          .where(eq(enquiries.id, existing.id))
          .returning();

        await tx.insert(enquiryEvents).values({
          enquiryId: existing.id,
          eventType: data.status && data.status !== existing.status ? "STATUS_CHANGED" : "ENQUIRY_UPDATED",
          previousStatus: existing.status,
          newStatus: data.status ?? existing.status,
          actorUserId: request.authUser?.id ?? null,
          metadata: {
            assignedUserId: data.assignedUserId,
            reason: data.reason,
          },
        });

        return row;
      });

      await recordAuditLog({
        actorUserId: request.authUser?.id,
        action: "ENQUIRY_UPDATED",
        entityType: "enquiry",
        entityId: existing.id,
        requestId: request.id,
        safeMetadata: { previousStatus: existing.status, newStatus: updated?.status },
      });

      return { enquiry: updated };
    }
  );

  app.post<{ Params: { id: string } }>(
    "/api/v1/admin/enquiries/:id/notes",
    { preHandler: [requireOpsOrAdmin] },
    async (request, reply) => {
      const parsed = AddEnquiryNoteSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({ error: "Note cannot be empty." });
      }

      const existing = await db.query.enquiries.findFirst({
        where: eq(enquiries.id, request.params.id),
      });
      if (!existing) {
        return reply.code(404).send({ error: "Enquiry not found." });
      }

      const [note] = await db
        .insert(enquiryNotes)
        .values({
          enquiryId: existing.id,
          authorUserId: request.authUser!.id,
          note: parsed.data.note,
        })
        .returning();

      await db.insert(enquiryEvents).values({
        enquiryId: existing.id,
        eventType: "NOTE_ADDED",
        previousStatus: existing.status,
        newStatus: existing.status,
        actorUserId: request.authUser!.id,
        metadata: {},
      });

      return reply.code(201).send({ note });
    }
  );

  app.get("/api/v1/admin/tracking", { preHandler: [requireAnyStaff] }, async () => {
    const items = await db
      .select()
      .from(shipmentTrackings)
      .orderBy(desc(shipmentTrackings.lastUpdatedAt));
    return { items };
  });

  app.post("/api/v1/admin/tracking", { preHandler: [requireOpsOrAdmin] }, async (request, reply) => {
    const parsed = CreateTrackingSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "Invalid shipment tracking record.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    const nowIso = new Date().toISOString();
    const [created] = await db
      .insert(shipmentTrackings)
      .values({
        referenceNumber: data.referenceNumber.toUpperCase(),
        billOfLading: data.billOfLading.toUpperCase(),
        clientName: data.clientName,
        currentStatus: data.currentStatus,
        notes: data.notes,
        isPublicVisible: data.isPublicVisible,
        statusHistory: [
          {
            status: data.currentStatus,
            note: data.notes,
            timestamp: nowIso,
            updatedBy: request.authUser?.displayName ?? "Staff",
          },
        ],
      })
      .returning();

    await recordAuditLog({
      actorUserId: request.authUser?.id,
      action: "TRACKING_CREATED",
      entityType: "shipment_tracking",
      entityId: created?.id ?? data.referenceNumber,
      requestId: request.id,
    });

    return reply.code(201).send({ item: created });
  });

  app.patch<{ Params: { id: string } }>(
    "/api/v1/admin/tracking/:id",
    { preHandler: [requireOpsOrAdmin] },
    async (request, reply) => {
      const parsed = UpdateTrackingSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({ error: "Invalid tracking update." });
      }

      const existing = await db.query.shipmentTrackings.findFirst({
        where: eq(shipmentTrackings.id, request.params.id),
      });
      if (!existing) {
        return reply.code(404).send({ error: "Tracking record not found." });
      }

      const nextHistory = [
        ...existing.statusHistory,
        {
          status: parsed.data.currentStatus,
          note: parsed.data.notes,
          timestamp: new Date().toISOString(),
          updatedBy: request.authUser?.displayName ?? "Staff",
        },
      ];

      const [updated] = await db
        .update(shipmentTrackings)
        .set({
          currentStatus: parsed.data.currentStatus,
          notes: parsed.data.notes,
          statusHistory: nextHistory,
          ...(parsed.data.isPublicVisible !== undefined
            ? { isPublicVisible: parsed.data.isPublicVisible }
            : {}),
          lastUpdatedAt: new Date(),
        })
        .where(eq(shipmentTrackings.id, existing.id))
        .returning();

      await recordAuditLog({
        actorUserId: request.authUser?.id,
        action: "TRACKING_UPDATED",
        entityType: "shipment_tracking",
        entityId: existing.id,
        requestId: request.id,
        safeMetadata: { status: parsed.data.currentStatus },
      });

      return { item: updated };
    }
  );

  app.get("/api/v1/admin/articles", { preHandler: [requireAnyStaff] }, async () => {
    const items = await db.select().from(articles).orderBy(desc(articles.updatedAt));
    return { items };
  });

  app.post("/api/v1/admin/articles", { preHandler: [requireAnyStaff] }, async (request, reply) => {
    const parsed = CreateArticleSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "Invalid article fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    const [created] = await db
      .insert(articles)
      .values({
        ...data,
        publishedAt: data.status === "PUBLISHED" ? new Date() : null,
      })
      .returning();

    await recordAuditLog({
      actorUserId: request.authUser?.id,
      action: "ARTICLE_CREATED",
      entityType: "article",
      entityId: created?.id ?? data.slug,
      requestId: request.id,
    });

    return reply.code(201).send({ item: created });
  });

  app.get("/api/v1/admin/faqs", { preHandler: [requireAnyStaff] }, async () => {
    const items = await db.select().from(faqs).orderBy(faqs.sortOrder);
    return { items };
  });

  app.post("/api/v1/admin/faqs", { preHandler: [requireAnyStaff] }, async (request, reply) => {
    const parsed = CreateFaqSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: "Invalid FAQ fields." });
    }
    const [created] = await db
      .insert(faqs)
      .values({ ...parsed.data, reviewedAt: new Date() })
      .returning();

    return reply.code(201).send({ item: created });
  });

  app.get("/api/v1/admin/contact-messages", { preHandler: [requireAnyStaff] }, async () => {
    const items = await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt))
      .limit(100);
    return { items };
  });

  app.get("/api/v1/admin/settings", { preHandler: [requireAnyStaff] }, async () => {
    const row = await db.query.siteSettings.findFirst({
      where: eq(siteSettings.id, "default"),
    });
    return { settings: row };
  });

  app.patch("/api/v1/admin/settings", { preHandler: [requireAdminOnly] }, async (request, reply) => {
    const parsed = UpdateSiteSettingsSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "Invalid site settings payload.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const [updated] = await db
      .update(siteSettings)
      .set({
        ...parsed.data,
        updatedAt: new Date(),
      })
      .where(eq(siteSettings.id, "default"))
      .returning();

    await recordAuditLog({
      actorUserId: request.authUser?.id,
      action: "SITE_SETTINGS_UPDATED",
      entityType: "site_settings",
      entityId: "default",
      requestId: request.id,
      safeMetadata: { updatedKeys: Object.keys(parsed.data) },
    });

    return { settings: updated };
  });

  app.get("/api/v1/admin/audit-logs", { preHandler: [requireAdminOnly] }, async () => {
    const items = await db
      .select()
      .from(auditLogs)
      .orderBy(desc(auditLogs.createdAt))
      .limit(100);
    return { items };
  });
}
