import type { SiteSettingsPublic } from "@samkn/contracts";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ?? "http://localhost:3000";

const API_BASE =
  process.env.API_INTERNAL_URL?.replace(/\/+$/, "") ?? "http://localhost:4000";

export const FALLBACK_SITE_CONFIG: SiteSettingsPublic = {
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

const CACHE_TTL_MS = 30_000;
let cachedSiteConfig: { value: SiteSettingsPublic; expiresAt: number } | null = null;
let cachedArticles: { value: PublicArticleSummary[]; expiresAt: number } | null = null;
let cachedFaqs: { value: PublicFaqItem[]; expiresAt: number } | null = null;

export async function fetchPublicSiteConfig(): Promise<SiteSettingsPublic> {
  if (cachedSiteConfig && Date.now() < cachedSiteConfig.expiresAt) {
    return cachedSiteConfig.value;
  }
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/config`, {
      signal: AbortSignal.timeout(450),
      next: { revalidate: 60 },
    });
    if (!res.ok) return FALLBACK_SITE_CONFIG;
    const data = (await res.json()) as SiteSettingsPublic;
    cachedSiteConfig = { value: data, expiresAt: Date.now() + CACHE_TTL_MS };
    return data;
  } catch {
    cachedSiteConfig = { value: FALLBACK_SITE_CONFIG, expiresAt: Date.now() + CACHE_TTL_MS };
    return FALLBACK_SITE_CONFIG;
  }
}

export interface PublicArticleSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  authorName: string;
  reviewerName: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface PublicArticleDetail extends PublicArticleSummary {
  body: string;
  sourceLinks: Array<{ label: string; url: string }>;
}

export interface PublicFaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  reviewedAt: string | null;
}

export const FALLBACK_ARTICLES: PublicArticleDetail[] = [
  {
    id: "fallback-1",
    slug: "what-to-prepare-before-requesting-a-clearing-quote",
    title: "What Information to Prepare Before Requesting a Clearing and Forwarding Quote",
    excerpt:
      "A practical checklist of shipment details and commercial documents that help a Mombasa clearing team review your cargo accurately.",
    body: [
      "When requesting a clearing or freight forwarding quotation in Mombasa, incomplete details often slow down the initial assessment. Preparing a concise summary upfront allows an operations team to identify the right customs regime, potential permits, and handling steps.",
      "## 1. Cargo Description and Commodity Type",
      "Provide a plain description of the goods rather than a vague category. Whether the consignment is general commercial merchandise, machinery, vehicles, or personal effects determines applicable declarations and inspection rules.",
      "## 2. Origin, Destination, and Transport Mode",
      "Specify the country or port of loading, whether the shipment arrives by sea or air, and the final delivery town in Kenya or the region. If inland delivery is not yet decided, note that it is still pending.",
      "## 3. Approximate Volume or Weight",
      "Indicate container size and count (for example 20ft or 40ft FCL), loose cargo CBM (LCL), or gross weight and package count for air freight.",
      "## 4. Available Commercial Documents",
      "Even before a vessel docks, having a draft Commercial Invoice, Packing List, or Bill of Lading / Air Waybill helps flag discrepancies early. Note that exact document requirements depend on your commodity and current KRA regulations.",
    ].join("\n\n"),
    authorName: "SAM KN CARGO Operations",
    reviewerName: "Import Readiness Guide",
    sourceLinks: [
      { label: "Kenya Revenue Authority", url: "https://www.kra.go.ke/" },
      { label: "Kenya Ports Authority", url: "https://kpa.co.ke/" },
    ],
    publishedAt: "2026-12-08T09:00:00Z",
    updatedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "fallback-2",
    slug: "understanding-customs-clearance-stages-kenya",
    title: "Understanding the Stages of Import Customs Clearance in Kenya",
    excerpt:
      "An educational overview of how import documentation moves from pre-arrival review through KRA declaration, verification, and port release.",
    body: [
      "First-time importers are often uncertain about what happens between a vessel arriving at Mombasa Port and cargo leaving the terminal. While exact timelines depend on your cargo and current customs rules, the workflow generally follows clear stages.",
      "## Stage 1: Pre-Arrival Document Review",
      "Commercial invoices, packing lists, transport documents, and applicable permits or certificates are checked for consistency before lodgement.",
      "## Stage 2: Customs Entry Declaration",
      "Entries are prepared with tariff (HS) classification and customs valuation details for submission in accordance with KRA procedures.",
      "## Stage 3: Duty Assessment and Payment",
      "Applicable import duties, VAT, and statutory levies are assessed by customs authorities and settled through approved payment channels.",
      "## Stage 4: Verification and Release",
      "Customs or partner agencies may select cargo for document verification, scanning, or physical inspection. Release is granted only by the relevant authorities once compliance checks are satisfied.",
      "## Stage 5: Port Charges, Delivery Order, and Gate-Out",
      "Shipping line release and port/terminal charges are cleared before transport is coordinated to the final destination.",
    ].join("\n\n"),
    authorName: "SAM KN CARGO Operations",
    reviewerName: "Customs Process Guide",
    sourceLinks: [
      {
        label: "Kenya Revenue Authority — Become a Customs Agent",
        url: "https://www.kra.go.ke/tax-experts/about-tax-experts/about-tax-experts/become-a-customs-agent",
      },
    ],
    publishedAt: "2026-12-08T09:00:00Z",
    updatedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "fallback-3",
    slug: "avoiding-avoidable-port-delays-and-demurrage-mombasa",
    title: "Common Information Gaps That Cause Port Delays and Demurrage at Mombasa",
    excerpt:
      "Learn why mismatched invoices, late permits, and unclear consignee details lead to storage charges—and how early preparation helps.",
    body: [
      "Demurrage and port storage charges accrue when containers or cargo remain at the terminal beyond the free period granted by the shipping line or port operator. While no coordinator can control external inspections or vessel schedules, many delays stem from preventable paperwork gaps.",
      "## Mismatched Commercial Documents",
      "Differences in weights, package counts, or consignee names between the Bill of Lading, Commercial Invoice, and Packing List commonly trigger queries and amendments.",
      "## Missing Regulatory Permits or Certificates",
      "Certain regulated goods require pre-shipment conformity certificates or agency permits before entry lodgement. Checking requirements prior to shipment avoids holding cargo at the port.",
      "## Late Pre-Arrival Engagement",
      "Sharing documents only after the ship has berthed leaves zero buffer to resolve discrepancies before free storage days begin counting down.",
    ].join("\n\n"),
    authorName: "SAM KN CARGO Operations",
    reviewerName: "Import Readiness Guide",
    sourceLinks: [{ label: "Kenya Ports Authority", url: "https://kpa.co.ke/" }],
    publishedAt: "2026-12-08T09:00:00Z",
    updatedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "fallback-4",
    slug: "understanding-kra-icms-idf-and-kebs-pvoc-kenya",
    title: "Understanding KRA iCMS, IDF, and KEBS PVoC Before Your Cargo Ships",
    excerpt:
      "A plain-language reference to Kenya's Integrated Customs Management System (iCMS), Import Declaration Forms, KEBS conformity checks, and agency permits.",
    body: [
      "Many clearance delays at Mombasa Port happen because key pre-shipment approvals were missed before the goods left origin. Knowing how Kenya's core customs terms fit together helps importers plan ahead.",
      "## KRA iCMS (Integrated Customs Management System)",
      "Customs entries in Kenya are lodged electronically through KRA's iCMS platform. Accurate commodity descriptions, HS tariff codes, and commercial values are required before assessment and verification.",
      "## Import Declaration Form (IDF) & KEBS PVoC",
      "Commercial imports typically require an Import Declaration Form (IDF) prior to shipment. Depending on the product category, the Kenya Bureau of Standards (KEBS) Pre-Export Verification of Conformity (PVoC) program may require a Certificate of Conformity (CoC) at origin—otherwise goods may face local inspection and applicable penalty rules on arrival.",
      "## Partner Government Agencies (OGA / PGA)",
      "Controlled goods such as food, pharmaceuticals, agricultural inputs, or vehicles may also require permits from Partner Government Agencies (such as KEPHIS, Port Health, or NTSA) alongside KRA customs release.",
    ].join("\n\n"),
    authorName: "SAM KN CARGO Operations",
    reviewerName: "Compliance & Permits Guide",
    sourceLinks: [
      { label: "Kenya Revenue Authority — Customs & Border Control", url: "https://www.kra.go.ke/" },
      { label: "Kenya Bureau of Standards (KEBS)", url: "https://www.kebs.org/" },
    ],
    publishedAt: "2026-12-08T09:00:00Z",
    updatedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "fallback-5",
    slug: "how-to-compare-freight-and-clearing-quotes-fairly",
    title: "How to Compare Freight & Clearing Quotes Fairly (Incoterms, CBM & Exclusions)",
    excerpt:
      "Why two quotes for the same container can look very different—and what Incoterms, statutory duties, and port charges to check before deciding.",
    body: [
      "When comparing quotations from clearing or forwarding providers, the lowest headline number can omit statutory or terminal charges that still have to be paid at Mombasa Port.",
      "## 1. Match the Exact Cargo Specs & Incoterms",
      "Ensure every quote is based on the exact same gross weight, CBM volume or container size, and Incoterms (for example EXW, FOB, or CIF). Under EXW or FOB, origin collection and international freight differ substantially from CIF Mombasa.",
      "## 2. Separate Statutory Taxes From Service Fees",
      "Import duty, VAT, IDF, and Railway Development Levy (RDL) are assessed by KRA based on HS classification and customs value. Confirm whether a quotation covers coordination fees only or includes estimated statutory disbursements.",
      "## 3. Check Port, Shipping Line & Storage Boundaries",
      "Ask how shipping line local charges (delivery order, container deposit), KPA/CFS handling, and free-storage limits are handled so unexpected port charges do not catch you off guard.",
    ].join("\n\n"),
    authorName: "SAM KN CARGO Operations",
    reviewerName: "Commercial & Cost Guide",
    sourceLinks: [
      { label: "Kenya Revenue Authority", url: "https://www.kra.go.ke/" },
      { label: "Kenya Ports Authority", url: "https://kpa.co.ke/" },
    ],
    publishedAt: "2026-12-08T09:00:00Z",
    updatedAt: "2026-12-08T09:00:00Z",
  },
];

export const FALLBACK_FAQS: PublicFaqItem[] = [
  {
    id: "faq-1",
    category: "Getting a Quote",
    question: "What information should I have ready before requesting a clearing quote?",
    answer:
      "Share your cargo description, expected origin and destination, transport mode (sea, air, road, or multimodal if known), approximate volume or container count, and any documents you already hold such as a Commercial Invoice, Packing List, or Bill of Lading. If you do not yet have all details, submit what you know and our team can advise.",
    reviewedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "faq-2",
    category: "Timeframes",
    question: "How long does customs clearance take at the Port of Mombasa?",
    answer:
      "This depends on your cargo and current customs requirements. Timeframes depend on completeness of commercial documents, whether physical or scanner inspection is selected by customs authorities, duty payment timing, and shipping line release.",
    reviewedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "faq-3",
    category: "Documents",
    question: "What documents are commonly needed for import clearance in Kenya?",
    answer:
      "Commonly requested documents include a Commercial Invoice, Packing List, Bill of Lading or Air Waybill, Import Declaration Form (IDF) where applicable, Certificate of Conformity (PVoC) where applicable, and any product-specific permits. Exact requirements vary by commodity and current KRA/regulatory rules.",
    reviewedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "faq-4",
    category: "Charges",
    question: "What determines the total cost of clearing and moving cargo?",
    answer:
      "Costs typically include statutory customs duties and taxes assessed by Kenya Revenue Authority, port or terminal charges, shipping line/carrier fees, applicable inspection fees, clearing coordination fees, and inland transport. We review your shipment details before preparing a scope and quotation.",
    reviewedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "faq-5",
    category: "Compliance",
    question: "Can SAM KN CARGO guarantee fixed customs release dates or zero inspection?",
    answer:
      "No clearing company controls regulatory decisions made by Kenya Revenue Authority (KRA) or port authorities. Duty assessments, verification selections, and release approvals remain the authority of customs and relevant government agencies.",
    reviewedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "faq-6",
    category: "Port Release",
    question: "Does shipping line or airline tracking showing 'Arrived' mean my cargo is released?",
    answer:
      "No. Carrier tracking only reports vessel or flight movement. Before physical collection can occur, KRA iCMS customs clearance, any Partner Government Agency (OGA) verifications, shipping line delivery order release, and terminal handling charges must all be completed.",
    reviewedAt: "2026-12-08T09:00:00Z",
  },
  {
    id: "faq-7",
    category: "Mombasa Port Gateways",
    question: "What is the difference between clearing at Mombasa Port Terminal and a CFS?",
    answer:
      "Full container cargo may be cleared directly at the Mombasa Port terminal or nominated to an appointed Mombasa Container Freight Station (CFS). Consolidated (LCL) cargo is unstuffed and cleared at a CFS yard. Your Bill of Lading and port nomination determine where verification and release take place.",
    reviewedAt: "2026-12-08T09:00:00Z",
  },
];

export async function fetchPublicArticles(): Promise<PublicArticleSummary[]> {
  if (cachedArticles && Date.now() < cachedArticles.expiresAt) {
    return cachedArticles.value;
  }
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/articles`, {
      signal: AbortSignal.timeout(450),
      next: { revalidate: 120 },
    });
    if (!res.ok) return FALLBACK_ARTICLES;
    const data = (await res.json()) as { items?: PublicArticleSummary[] };
    const value = data.items && data.items.length > 0 ? data.items : FALLBACK_ARTICLES;
    cachedArticles = { value, expiresAt: Date.now() + CACHE_TTL_MS };
    return value;
  } catch {
    cachedArticles = { value: FALLBACK_ARTICLES, expiresAt: Date.now() + CACHE_TTL_MS };
    return FALLBACK_ARTICLES;
  }
}

export async function fetchPublicArticleBySlug(
  slug: string
): Promise<PublicArticleDetail | null> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/articles/${encodeURIComponent(slug)}`, {
      signal: AbortSignal.timeout(450),
      next: { revalidate: 120 },
    });
    if (res.ok) {
      return (await res.json()) as PublicArticleDetail;
    }
  } catch {
    // Fallback below
  }
  return FALLBACK_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export async function fetchPublicFaqs(): Promise<PublicFaqItem[]> {
  if (cachedFaqs && Date.now() < cachedFaqs.expiresAt) {
    return cachedFaqs.value;
  }
  try {
    const res = await fetch(`${API_BASE}/api/v1/public/faqs`, {
      signal: AbortSignal.timeout(450),
      next: { revalidate: 120 },
    });
    if (!res.ok) return FALLBACK_FAQS;
    const data = (await res.json()) as { items?: PublicFaqItem[] };
    const value = data.items && data.items.length > 0 ? data.items : FALLBACK_FAQS;
    cachedFaqs = { value, expiresAt: Date.now() + CACHE_TTL_MS };
    return value;
  } catch {
    cachedFaqs = { value: FALLBACK_FAQS, expiresAt: Date.now() + CACHE_TTL_MS };
    return FALLBACK_FAQS;
  }
}
