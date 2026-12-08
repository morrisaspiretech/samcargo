import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import {
  CARGO_TYPES,
  CONTENT_STATUSES,
  ENQUIRY_STATUSES,
  SERVICE_TYPES,
  TRACKING_STAGES,
  TRADE_DIRECTIONS,
  TRANSPORT_MODES,
  USER_ROLES,
} from "@samkn/contracts";

export const userRoleEnum = pgEnum("user_role", USER_ROLES);
export const enquiryStatusEnum = pgEnum("enquiry_status", ENQUIRY_STATUSES);
export const serviceTypeEnum = pgEnum("service_type", SERVICE_TYPES);
export const tradeDirectionEnum = pgEnum("trade_direction", TRADE_DIRECTIONS);
export const cargoTypeEnum = pgEnum("cargo_type", CARGO_TYPES);
export const transportModeEnum = pgEnum("transport_mode", TRANSPORT_MODES);
export const trackingStageEnum = pgEnum("tracking_stage", TRACKING_STAGES);
export const contentStatusEnum = pgEnum("content_status", CONTENT_STATUSES);

export const users = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    email: varchar("email", { length: 160 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    displayName: varchar("display_name", { length: 120 }).notNull(),
    role: userRoleEnum("role").notNull().default("OPERATIONS"),
    isActive: boolean("is_active").notNull().default(true),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("users_email_idx").on(table.email)]
);

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    tokenHash: varchar("token_hash", { length: 128 }).notNull().unique(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    ipAddress: varchar("ip_address", { length: 64 }),
    userAgent: varchar("user_agent", { length: 256 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("sessions_user_id_idx").on(table.userId),
    index("sessions_expires_at_idx").on(table.expiresAt),
  ]
);

export const enquiries = pgTable(
  "enquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    publicReference: varchar("public_reference", { length: 32 }).notNull().unique(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    companyName: varchar("company_name", { length: 160 }).notNull().default(""),
    phone: varchar("phone", { length: 40 }).notNull(),
    email: varchar("email", { length: 160 }).notNull().default(""),
    serviceType: serviceTypeEnum("service_type").notNull(),
    tradeDirection: tradeDirectionEnum("trade_direction").notNull().default("IMPORT"),
    cargoType: cargoTypeEnum("cargo_type").notNull().default("GENERAL_CARGO"),
    cargoDescription: text("cargo_description").notNull(),
    origin: varchar("origin", { length: 160 }).notNull().default("Not yet confirmed"),
    destination: varchar("destination", { length: 160 }).notNull().default("Not yet confirmed"),
    mode: transportModeEnum("mode").notNull().default("NOT_SURE"),
    volume: varchar("volume", { length: 120 }).notNull().default(""),
    expectedDate: varchar("expected_date", { length: 60 }).notNull().default(""),
    documentsAvailable: jsonb("documents_available").$type<string[]>().notNull().default([]),
    message: text("message").notNull().default(""),
    howDidYouHear: varchar("how_did_you_hear", { length: 120 }).notNull().default(""),
    source: varchar("source", { length: 120 }).notNull().default("website_quote_form"),
    status: enquiryStatusEnum("status").notNull().default("NEW"),
    assignedUserId: uuid("assigned_user_id").references(() => users.id, { onDelete: "set null" }),
    nextFollowUpAt: timestamp("next_follow_up_at", { withTimezone: true }),
    notificationStatus: varchar("notification_status", { length: 32 }).notNull().default("PENDING"),
    notificationError: text("notification_error"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("enquiries_status_idx").on(table.status),
    index("enquiries_created_at_idx").on(table.createdAt),
    index("enquiries_public_ref_idx").on(table.publicReference),
    index("enquiries_assigned_idx").on(table.assignedUserId),
  ]
);

export const enquiryNotes = pgTable(
  "enquiry_notes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    enquiryId: uuid("enquiry_id")
      .notNull()
      .references(() => enquiries.id, { onDelete: "cascade" }),
    authorUserId: uuid("author_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    note: text("note").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("enquiry_notes_enquiry_idx").on(table.enquiryId)]
);

export const enquiryEvents = pgTable(
  "enquiry_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    enquiryId: uuid("enquiry_id")
      .notNull()
      .references(() => enquiries.id, { onDelete: "cascade" }),
    eventType: varchar("event_type", { length: 64 }).notNull(),
    previousStatus: enquiryStatusEnum("previous_status"),
    newStatus: enquiryStatusEnum("new_status"),
    actorUserId: uuid("actor_user_id").references(() => users.id, { onDelete: "set null" }),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("enquiry_events_enquiry_idx").on(table.enquiryId)]
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    publicReference: varchar("public_reference", { length: 32 }).notNull().unique(),
    name: varchar("name", { length: 120 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    email: varchar("email", { length: 160 }).notNull().default(""),
    enquiryType: varchar("enquiry_type", { length: 80 }).notNull().default("General Enquiry"),
    message: text("message").notNull(),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("contact_messages_created_at_idx").on(table.createdAt)]
);

export interface TrackingHistoryEntry {
  status: (typeof TRACKING_STAGES)[number];
  note: string;
  timestamp: string;
  updatedBy: string;
}

export const shipmentTrackings = pgTable(
  "shipment_trackings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    referenceNumber: varchar("reference_number", { length: 80 }).notNull().unique(),
    billOfLading: varchar("bill_of_lading", { length: 80 }).notNull().default(""),
    clientName: varchar("client_name", { length: 160 }).notNull(),
    currentStatus: trackingStageEnum("current_status").notNull().default("DOCUMENTS_RECEIVED"),
    statusHistory: jsonb("status_history").$type<TrackingHistoryEntry[]>().notNull().default([]),
    notes: text("notes").notNull().default(""),
    isPublicVisible: boolean("is_public_visible").notNull().default(true),
    lastUpdatedAt: timestamp("last_updated_at", { withTimezone: true }).defaultNow().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("shipment_trackings_ref_idx").on(table.referenceNumber),
    index("shipment_trackings_bol_idx").on(table.billOfLading),
  ]
);

export const articles = pgTable(
  "articles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull().unique(),
    title: varchar("title", { length: 200 }).notNull(),
    excerpt: text("excerpt").notNull(),
    body: text("body").notNull(),
    authorName: varchar("author_name", { length: 120 }).notNull(),
    reviewerName: varchar("reviewer_name", { length: 120 }).notNull().default(""),
    sourceLinks: jsonb("source_links")
      .$type<Array<{ label: string; url: string }>>()
      .notNull()
      .default([]),
    status: contentStatusEnum("status").notNull().default("DRAFT"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("articles_slug_idx").on(table.slug)]
);

export const faqs = pgTable(
  "faqs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    question: varchar("question", { length: 300 }).notNull(),
    answer: text("answer").notNull(),
    category: varchar("category", { length: 80 }).notNull(),
    status: contentStatusEnum("status").notNull().default("PUBLISHED"),
    sortOrder: integer("sort_order").notNull().default(0),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("faqs_category_idx").on(table.category)]
);

export const jobApplications = pgTable(
  "job_applications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    publicReference: varchar("public_reference", { length: 32 }).notNull().unique(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    phone: varchar("phone", { length: 40 }).notNull(),
    email: varchar("email", { length: 160 }).notNull(),
    positionTitle: varchar("position_title", { length: 120 }).notNull(),
    coverNote: text("cover_note").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("job_applications_position_idx").on(table.positionTitle)]
);

export const siteSettings = pgTable("site_settings", {
  id: varchar("id", { length: 32 }).primaryKey().default("default"),
  companyDisplayName: varchar("company_display_name", { length: 120 })
    .notNull()
    .default("SAM KN CARGO"),
  legalEntityName: varchar("legal_entity_name", { length: 200 }),
  tagline: varchar("tagline", { length: 160 })
    .notNull()
    .default("Moving Cargo, Connecting Businesses"),
  locationLabel: varchar("location_label", { length: 120 })
    .notNull()
    .default("Mombasa, Kenya"),
  officeAddress: text("office_address"),
  officeHours: varchar("office_hours", { length: 160 }),
  phoneDisplay: varchar("phone_display", { length: 40 }).notNull().default("0797577032"),
  phoneHref: varchar("phone_href", { length: 40 }).notNull().default("+254797577032"),
  whatsappInternational: varchar("whatsapp_international", { length: 32 })
    .notNull()
    .default("254797577032"),
  emailAddress: varchar("email_address", { length: 160 }),
  customsRoleStatement: text("customs_role_statement")
    .notNull()
    .default(
      "SAM KN CARGO coordinates customs clearance documentation and port release processes in Mombasa. Formal customs agent licence details are pending owner verification prior to publication."
    ),
  customsLicenceVerified: boolean("customs_licence_verified").notNull().default(false),
  transportOwnershipMode: varchar("transport_ownership_mode", { length: 40 })
    .notNull()
    .default("UNSPECIFIED"),
  enableWhatsApp: boolean("enable_whatsapp").notNull().default(false),
  enablePublicTracking: boolean("enable_public_tracking").notNull().default(false),
  enableExportPage: boolean("enable_export_page").notNull().default(false),
  enableModePages: boolean("enable_mode_pages").notNull().default(false),
  enableMapEmbed: boolean("enable_map_embed").notNull().default(false),
  enableTestimonials: boolean("enable_testimonials").notNull().default(false),
  enableCareersForm: boolean("enable_careers_form").notNull().default(true),
  privacyContactEmail: varchar("privacy_contact_email", { length: 160 }),
  responseExpectationNote: varchar("response_expectation_note", { length: 300 })
    .notNull()
    .default("Thank you. Our team will review your shipment details and advise on the next steps."),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const consentRecords = pgTable(
  "consent_records",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    subjectContact: varchar("subject_contact", { length: 160 }).notNull(),
    purpose: varchar("purpose", { length: 120 }).notNull(),
    policyVersion: varchar("policy_version", { length: 32 }).notNull().default("2026-12-v1"),
    source: varchar("source", { length: 120 }).notNull(),
    capturedAt: timestamp("captured_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("consent_records_captured_idx").on(table.capturedAt)]
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    actorUserId: uuid("actor_user_id").references(() => users.id, { onDelete: "set null" }),
    action: varchar("action", { length: 120 }).notNull(),
    entityType: varchar("entity_type", { length: 80 }).notNull(),
    entityId: varchar("entity_id", { length: 80 }).notNull(),
    requestId: varchar("request_id", { length: 64 }),
    safeMetadata: jsonb("safe_metadata").$type<Record<string, unknown>>().notNull().default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("audit_logs_entity_idx").on(table.entityType, table.entityId),
    index("audit_logs_created_at_idx").on(table.createdAt),
  ]
);
