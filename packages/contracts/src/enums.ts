export const USER_ROLES = ["ADMIN", "OPERATIONS", "EDITOR"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const ENQUIRY_STATUSES = [
  "NEW",
  "UNDER_REVIEW",
  "NEED_INFORMATION",
  "QUOTE_IN_PREPARATION",
  "QUOTE_SENT",
  "WON",
  "LOST",
  "CLOSED_NOT_SERVICEABLE",
] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const ENQUIRY_STATUS_LABELS: Record<EnquiryStatus, string> = {
  NEW: "New",
  UNDER_REVIEW: "Under review",
  NEED_INFORMATION: "Need information",
  QUOTE_IN_PREPARATION: "Quote in preparation",
  QUOTE_SENT: "Quote sent",
  WON: "Won / confirmed",
  LOST: "Lost",
  CLOSED_NOT_SERVICEABLE: "Closed / not serviceable",
};

export const SERVICE_TYPES = [
  "CUSTOMS_CLEARING",
  "FREIGHT_FORWARDING",
  "IMPORT_CLEARING",
  "EXPORT_FORWARDING",
  "PORT_TO_DOOR_LOGISTICS",
  "DOCUMENTATION_SUPPORT",
  "NOT_SURE",
] as const;
export type ServiceType = (typeof SERVICE_TYPES)[number];

export const SERVICE_TYPE_LABELS: Record<ServiceType, string> = {
  CUSTOMS_CLEARING: "Customs Clearing",
  FREIGHT_FORWARDING: "Freight Forwarding",
  IMPORT_CLEARING: "Import Clearing",
  EXPORT_FORWARDING: "Export Forwarding & Documentation",
  PORT_TO_DOOR_LOGISTICS: "Port-to-Door Logistics Coordination",
  DOCUMENTATION_SUPPORT: "Documentation Support",
  NOT_SURE: "Not sure / advise me",
};

export const TRADE_DIRECTIONS = ["IMPORT", "EXPORT", "TRANSIT", "OTHER"] as const;
export type TradeDirection = (typeof TRADE_DIRECTIONS)[number];

export const CARGO_TYPES = [
  "GENERAL_CARGO",
  "PERSONAL_EFFECTS",
  "VEHICLES",
  "DANGEROUS_GOODS",
  "PROJECT_CARGO",
  "OTHER",
] as const;
export type CargoType = (typeof CARGO_TYPES)[number];

export const CARGO_TYPE_LABELS: Record<CargoType, string> = {
  GENERAL_CARGO: "General Cargo",
  PERSONAL_EFFECTS: "Personal Effects / Household Goods",
  VEHICLES: "Vehicles",
  DANGEROUS_GOODS: "Dangerous Goods",
  PROJECT_CARGO: "Project Cargo",
  OTHER: "Other",
};

export const TRANSPORT_MODES = ["SEA", "AIR", "ROAD", "MULTIMODAL", "NOT_SURE"] as const;
export type TransportMode = (typeof TRANSPORT_MODES)[number];

export const TRACKING_STAGES = [
  "DOCUMENTS_RECEIVED",
  "DECLARATION_LODGED",
  "DUTY_PAID",
  "RELEASED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
] as const;
export type TrackingStage = (typeof TRACKING_STAGES)[number];

export const TRACKING_STAGE_LABELS: Record<TrackingStage, string> = {
  DOCUMENTS_RECEIVED: "Documents Received",
  DECLARATION_LODGED: "Declaration Lodged",
  DUTY_PAID: "Duty Paid",
  RELEASED: "Released",
  OUT_FOR_DELIVERY: "Out for Delivery",
  DELIVERED: "Delivered",
};

export const CONTENT_STATUSES = ["DRAFT", "IN_REVIEW", "PUBLISHED", "ARCHIVED"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];
