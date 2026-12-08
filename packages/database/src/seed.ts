import crypto from "node:crypto";
import { eq } from "drizzle-orm";
import { db, pool } from "./client.js";
import { articles, faqs, siteSettings, users } from "./schema.js";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function seed() {
  const adminEmail = process.env.ADMIN_SEED_EMAIL ?? "admin@samkncargo.example";
  const adminPassword = process.env.ADMIN_SEED_PASSWORD ?? "ChangeMe123!";

  const existingAdmin = await db.query.users.findFirst({
    where: eq(users.email, adminEmail),
  });

  if (!existingAdmin) {
    await db.insert(users).values({
      email: adminEmail,
      displayName: "SAM KN Operations Admin",
      passwordHash: hashPassword(adminPassword),
      role: "ADMIN",
      isActive: true,
    });
    console.log(`Seeded admin user: ${adminEmail}`);
  }

  const existingSettings = await db.query.siteSettings.findFirst({
    where: eq(siteSettings.id, "default"),
  });

  if (!existingSettings) {
    await db.insert(siteSettings).values({
      id: "default",
      companyDisplayName: "SAM KN CARGO",
      tagline: "Moving Cargo, Connecting Businesses",
      locationLabel: "Mombasa, Kenya",
      phoneDisplay: "0797577032",
      phoneHref: "+254797577032",
      whatsappInternational: "254797577032",
      customsLicenceVerified: false,
      transportOwnershipMode: "UNSPECIFIED",
      enableWhatsApp: false,
      enablePublicTracking: false,
      enableExportPage: false,
      enableModePages: false,
      enableMapEmbed: false,
      enableTestimonials: false,
      enableCareersForm: true,
    });
    console.log("Seeded default site_settings with verification guardrails.");
  }

  const starterFaqs = [
    {
      question: "What information should I have ready before requesting a clearing quote?",
      answer:
        "Share your cargo description, expected origin and destination, transport mode (sea, air, road, or multimodal if known), approximate volume or container count, and any documents you already hold such as a Commercial Invoice, Packing List, or Bill of Lading. If you do not yet have all details, submit what you know and our team can advise.",
      category: "Getting a Quote",
      sortOrder: 1,
    },
    {
      question: "How long does customs clearance take at the Port of Mombasa?",
      answer:
        "Clearance timeframes depend on your cargo type, completeness of commercial documents, whether physical or scanner inspection is selected by customs authorities, duty payment timing, and current customs requirements. Submitting accurate documents before vessel arrival helps reduce avoidable documentation delays.",
      category: "Timeframes",
      sortOrder: 2,
    },
    {
      question: "What documents are commonly needed for import clearance in Kenya?",
      answer:
        "Commonly requested documents include a Commercial Invoice, Packing List, Bill of Lading or Air Waybill, Import Declaration Form (IDF) where applicable, Certificate of Conformity (PVoC) where applicable, and any product-specific permits. Exact requirements depend on your commodity and current KRA/regulatory rules.",
      category: "Documents",
      sortOrder: 3,
    },
    {
      question: "What determines the total cost of clearing and moving cargo?",
      answer:
        "Total landed and clearing costs typically involve statutory customs duties and taxes assessed by Kenya Revenue Authority, port or terminal handling charges, shipping line or carrier fees, regulatory inspection fees where applicable, clearing coordination fees, and inland transport costs. Because charges vary by HS classification, value, and cargo volume, we review your shipment details before issuing a scope and quotation.",
      category: "Charges",
      sortOrder: 4,
    },
    {
      question: "Can SAM KN CARGO guarantee fixed customs release dates or zero inspection?",
      answer:
        "No clearing company controls regulatory decisions made by Kenya Revenue Authority (KRA) or port authorities. Duty assessments, verification selections, and release approvals remain the authority of customs and relevant government agencies. Our role is to prepare accurate documentation and coordinate promptly through each stage.",
      category: "Import & Export Rules",
      sortOrder: 5,
    },
  ];

  const existingFaqs = await db.select().from(faqs);
  if (existingFaqs.length === 0) {
    await db.insert(faqs).values(
      starterFaqs.map((item) => ({
        ...item,
        status: "PUBLISHED" as const,
        reviewedAt: new Date(),
      }))
    );
    console.log("Seeded starter FAQs.");
  }

  const starterArticles = [
    {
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
      authorName: "SAM KN CARGO Editorial Draft",
      reviewerName: "Pending Operations Sign-Off",
      sourceLinks: [
        {
          label: "Kenya Revenue Authority — Customs & Border Control",
          url: "https://www.kra.go.ke/",
        },
        {
          label: "Kenya Ports Authority",
          url: "https://kpa.co.ke/",
        },
      ],
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-12-08T09:00:00Z"),
    },
    {
      slug: "understanding-customs-clearance-stages-kenya",
      title: "Understanding the Stages of Import Customs Clearance in Kenya",
      excerpt:
        "An educational overview of how import documentation moves from pre-arrival review through KRA declaration, verification, and port release.",
      body: [
        "First-time importers are often uncertain about what happens between a vessel arriving at Mombasa Port and cargo leaving the terminal. While exact timelines depend on your cargo and current customs rules, the workflow generally follows clear stages.",
        "## Stage 1: Pre-Arrival Document Review",
        "Commercial invoices, packing lists, transport documents, and applicable permits or certificates are checked for consistency before lodgement.",
        "## Stage 2: Customs Entry Declaration",
        "Entries are prepared with tariff (HS) classification and customs valuation details for submission into the customs system in accordance with KRA procedures.",
        "## Stage 3: Duty Assessment and Payment",
        "Applicable import duties, VAT, and statutory levies are assessed by customs authorities and settled through approved payment channels.",
        "## Stage 4: Verification and Release",
        "Customs or partner agencies may select cargo for document verification, scanning, or physical inspection. Release is granted only by the relevant authorities once compliance checks are satisfied.",
        "## Stage 5: Port Charges, Delivery Order, and Gate-Out",
        "Shipping line release and port/terminal charges are cleared before transport is coordinated to the final destination.",
      ].join("\n\n"),
      authorName: "SAM KN CARGO Editorial Draft",
      reviewerName: "Pending Compliance Sign-Off",
      sourceLinks: [
        {
          label: "Kenya Revenue Authority — Become a Customs Agent & Customs Guidance",
          url: "https://www.kra.go.ke/tax-experts/about-tax-experts/about-tax-experts/become-a-customs-agent",
        },
      ],
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-12-08T09:00:00Z"),
    },
    {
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
      authorName: "SAM KN CARGO Editorial Draft",
      reviewerName: "Pending Operations Sign-Off",
      sourceLinks: [
        {
          label: "Kenya Ports Authority",
          url: "https://kpa.co.ke/",
        },
      ],
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-12-08T09:00:00Z"),
    },
  ];

  const existingArticles = await db.select().from(articles);
  if (existingArticles.length === 0) {
    await db.insert(articles).values(starterArticles);
    console.log("Seeded starter resource articles.");
  }
}

seed()
  .then(() => {
    console.log("Seed completed successfully.");
  })
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
