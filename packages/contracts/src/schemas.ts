import { z } from "zod";
import { isValidPhoneNumber } from "@samkn/shared";
import {
  CARGO_TYPES,
  CONTENT_STATUSES,
  ENQUIRY_STATUSES,
  SERVICE_TYPES,
  TRACKING_STAGES,
  TRADE_DIRECTIONS,
  TRANSPORT_MODES,
  USER_ROLES,
} from "./enums.js";

const phoneField = z
  .string()
  .trim()
  .min(7, "Please enter a valid telephone number.")
  .max(30, "Phone number is too long.")
  .refine(isValidPhoneNumber, {
    message: "Please enter a valid Kenyan (e.g. 0797577032 or +254797577032) or international phone number.",
  });

export const CreateQuoteSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  companyName: z.string().trim().max(160).optional().default(""),
  phone: phoneField,
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160)
    .optional()
    .or(z.literal("")),
  serviceType: z.enum(SERVICE_TYPES, {
    errorMap: () => ({ message: "Please select the service you need." }),
  }),
  tradeDirection: z.enum(TRADE_DIRECTIONS).optional().default("IMPORT"),
  cargoType: z.enum(CARGO_TYPES).optional().default("GENERAL_CARGO"),
  cargoDescription: z
    .string()
    .trim()
    .min(3, "Please provide a brief description of your cargo.")
    .max(500),
  origin: z.string().trim().max(160).optional().default("Not yet confirmed"),
  destination: z.string().trim().max(160).optional().default("Not yet confirmed"),
  mode: z.enum(TRANSPORT_MODES).optional().default("NOT_SURE"),
  volume: z.string().trim().max(120).optional().default(""),
  expectedDate: z.string().trim().max(60).optional().default(""),
  documentsAvailable: z.array(z.string().trim().max(80)).max(12).optional().default([]),
  message: z.string().trim().max(1500).optional().default(""),
  howDidYouHear: z.string().trim().max(120).optional().default(""),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you have read the privacy notice." }),
  }),
  source: z.string().trim().max(120).optional().default("website_quote_form"),
  // Anti-bot honeypot: must remain empty
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export type CreateQuoteInput = z.infer<typeof CreateQuoteSchema>;

export const CreateContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: phoneField,
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160)
    .optional()
    .or(z.literal("")),
  enquiryType: z.string().trim().min(2).max(80).optional().default("General Enquiry"),
  message: z.string().trim().min(5, "Please enter your message.").max(1500),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you have read the privacy notice." }),
  }),
  website: z.string().max(0, "Invalid submission.").optional().default(""),
});

export type CreateContactInput = z.infer<typeof CreateContactSchema>;

export const TrackingLookupSchema = z.object({
  referenceNumber: z
    .string()
    .trim()
    .min(3, "Please enter a valid reference or Bill of Lading number.")
    .max(80),
});

export type TrackingLookupInput = z.infer<typeof TrackingLookupSchema>;

export const CreateTrackingSchema = z.object({
  referenceNumber: z.string().trim().min(3).max(80),
  billOfLading: z.string().trim().max(80).optional().default(""),
  clientName: z.string().trim().min(2).max(160),
  currentStatus: z.enum(TRACKING_STAGES),
  notes: z.string().trim().max(500).optional().default(""),
  isPublicVisible: z.boolean().optional().default(true),
});

export type CreateTrackingInput = z.infer<typeof CreateTrackingSchema>;

export const UpdateTrackingSchema = z.object({
  currentStatus: z.enum(TRACKING_STAGES),
  notes: z.string().trim().max(500).optional().default(""),
  isPublicVisible: z.boolean().optional(),
});

export type UpdateTrackingInput = z.infer<typeof UpdateTrackingSchema>;

export const UpdateEnquirySchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  assignedUserId: z.string().uuid().nullable().optional(),
  nextFollowUpAt: z.string().datetime().nullable().optional(),
  reason: z.string().trim().max(300).optional(),
});

export type UpdateEnquiryInput = z.infer<typeof UpdateEnquirySchema>;

export const AddEnquiryNoteSchema = z.object({
  note: z.string().trim().min(2, "Note cannot be empty.").max(2000),
});

export type AddEnquiryNoteInput = z.infer<typeof AddEnquiryNoteSchema>;

export const LoginSchema = z.object({
  email: z.string().trim().email("Valid email is required."),
  password: z.string().min(6, "Password is required.").max(128),
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const CreateCareerApplicationSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  phone: phoneField,
  email: z.string().trim().email("Valid email is required.").max(160),
  positionTitle: z.string().trim().min(2).max(120),
  coverNote: z.string().trim().min(10, "Please share a short note about your experience.").max(2000),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you have read the privacy notice." }),
  }),
  website: z.string().max(0).optional().default(""),
});

export type CreateCareerApplicationInput = z.infer<typeof CreateCareerApplicationSchema>;

export const SiteSettingsPublicSchema = z.object({
  companyDisplayName: z.string(),
  legalEntityName: z.string().nullable(),
  tagline: z.string(),
  locationLabel: z.string(),
  officeAddress: z.string().nullable(),
  officeHours: z.string().nullable(),
  phoneDisplay: z.string(),
  phoneHref: z.string(),
  whatsappInternational: z.string(),
  emailAddress: z.string().nullable(),
  customsRoleStatement: z.string(),
  customsLicenceVerified: z.boolean(),
  transportOwnershipMode: z.enum(["UNSPECIFIED", "COORDINATED_PARTNERS", "OWNED_AND_PARTNERS"]),
  enableWhatsApp: z.boolean(),
  enablePublicTracking: z.boolean(),
  enableExportPage: z.boolean(),
  enableModePages: z.boolean(),
  enableMapEmbed: z.boolean(),
  enableTestimonials: z.boolean(),
  enableCareersForm: z.boolean(),
  privacyContactEmail: z.string().nullable(),
  responseExpectationNote: z.string(),
});

export type SiteSettingsPublic = z.infer<typeof SiteSettingsPublicSchema>;

export const UpdateSiteSettingsSchema = SiteSettingsPublicSchema.partial();
export type UpdateSiteSettingsInput = z.infer<typeof UpdateSiteSettingsSchema>;

export const CreateArticleSchema = z.object({
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(3).max(200),
  excerpt: z.string().trim().min(10).max(400),
  body: z.string().trim().min(20),
  authorName: z.string().trim().min(2).max(120),
  reviewerName: z.string().trim().max(120).optional().default(""),
  sourceLinks: z.array(z.object({ label: z.string(), url: z.string().url() })).optional().default([]),
  status: z.enum(CONTENT_STATUSES).optional().default("DRAFT"),
});

export const CreateFaqSchema = z.object({
  question: z.string().trim().min(5).max(300),
  answer: z.string().trim().min(10).max(2000),
  category: z.string().trim().min(2).max(80),
  status: z.enum(CONTENT_STATUSES).optional().default("PUBLISHED"),
  sortOrder: z.number().int().min(0).max(999).optional().default(0),
});

export const CreateUserSchema = z.object({
  email: z.string().trim().email(),
  displayName: z.string().trim().min(2).max(120),
  role: z.enum(USER_ROLES),
  password: z.string().min(8).max(128),
});
