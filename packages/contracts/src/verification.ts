export interface VerificationItem {
  id: string;
  area: string;
  question: string;
  settingFlag: string;
  defaultSafeBehavior: string;
}

export const OWNER_VERIFICATION_CHECKLIST: VerificationItem[] = [
  {
    id: "OC-01",
    area: "Legal identity",
    question: "What is the exact registered company name and registration status?",
    settingFlag: "legalEntityName",
    defaultSafeBehavior: "Displays trading name SAM KN CARGO only without registration numbers.",
  },
  {
    id: "OC-02",
    area: "Customs clearance role",
    question: "Does SAM KN CARGO hold its own KRA customs agent licence or coordinate via a licensed partner?",
    settingFlag: "customsLicenceVerified",
    defaultSafeBehavior: "Uses neutral coordination wording; blocks 'Licensed Customs Agent' claim.",
  },
  {
    id: "OC-03",
    area: "Service scope",
    question: "Which services are confirmed active (export, sea/air freight, transit, transport)?",
    settingFlag: "enableExportPage",
    defaultSafeBehavior: "Hides unconfirmed optional service pages from navigation and sitemap.",
  },
  {
    id: "OC-04",
    area: "Routes & transport",
    question: "Which corridors/countries are served and is transport owned or contracted?",
    settingFlag: "transportOwnershipMode",
    defaultSafeBehavior: "Omits route maps and fleet-ownership claims.",
  },
  {
    id: "OC-05",
    area: "Operations & response SLA",
    question: "What is the real step-by-step workflow and response expectation after enquiry?",
    settingFlag: "responseExpectationNote",
    defaultSafeBehavior: "Promises team review without fabricated response-time guarantees.",
  },
  {
    id: "OC-06",
    area: "Public tracking readiness",
    question: "Are real shipment reference IDs, milestone updates, and staff ownership live?",
    settingFlag: "enablePublicTracking",
    defaultSafeBehavior: "Keeps /tracking gated (noindex & hidden from nav) until enabled by management.",
  },
  {
    id: "OC-07",
    area: "WhatsApp & Email",
    question: "Is 0797577032 registered on WhatsApp (+254797577032) and what is the monitored email?",
    settingFlag: "enableWhatsApp",
    defaultSafeBehavior: "Always displays click-to-call 0797577032; gates WhatsApp & email until confirmed.",
  },
  {
    id: "OC-08",
    area: "Office address & hours",
    question: "What is the customer-facing Mombasa office address, working hours, and map pin?",
    settingFlag: "enableMapEmbed",
    defaultSafeBehavior: "Shows broad location 'Mombasa, Kenya' without inventing a street pin or hours.",
  },
  {
    id: "OC-09",
    area: "Evidence & testimonials",
    question: "What real operational photos, certificates, or permissioned client testimonials exist?",
    settingFlag: "enableTestimonials",
    defaultSafeBehavior: "Never shows invented testimonials, stats, or stock port claims.",
  },
  {
    id: "OC-10",
    area: "Privacy & admin roster",
    question: "Who is the ODPC data-protection contact, retention period, and staff roster?",
    settingFlag: "privacyContactEmail",
    defaultSafeBehavior: "Marks privacy/terms pages with an owner legal-review notice.",
  },
];
