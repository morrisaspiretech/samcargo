import type { ServiceType } from "@samkn/contracts";

export interface ServiceDefinition {
  slug: string;
  serviceType: ServiceType;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  shortSummary: string;
  intro: string;
  whoItHelps: string[];
  included: string[];
  exclusionsAndThirdParties: string;
  processSteps: Array<{ title: string; detail: string }>;
  informationNeeded: string[];
  documentsUsuallyRequested: string[];
  factorsAffectingCostTime: string[];
  faqs: Array<{ question: string; answer: string }>;
  relatedGuideSlug: string;
  relatedGuideTitle: string;
  requiresFlag?: "enableExportPage" | "enableModePages";
  ownerVerificationNote?: string;
}

export const SERVICE_DEFINITIONS: ServiceDefinition[] = [
  {
    slug: "customs-clearance",
    serviceType: "CUSTOMS_CLEARING",
    seoTitle: "Customs Clearance Support in Mombasa | SAM KN CARGO",
    seoDescription:
      "Structured customs clearance documentation and port release coordination at Mombasa, Kenya. Request a shipment assessment from SAM KN CARGO.",
    h1: "Customs Clearance Support in Mombasa",
    shortSummary:
      "Pre-arrival document review, tariff classification support, declaration coordination, and port release follow-up.",
    intro:
      "Importers and traders moving goods through Mombasa need accurate paperwork before customs lodgement. SAM KN CARGO coordinates clearance preparation, document checks, and communication through port release so avoidable paperwork delays are caught early.",
    whoItHelps: [
      "Commercial importers bringing containerised (FCL) or consolidated (LCL) cargo through Mombasa",
      "SMEs and first-time importers who need guidance on required commercial documents",
      "Manufacturers and regional traders requiring clear updates from port arrival to release",
    ],
    included: [
      "Pre-arrival review of commercial invoices, packing lists, and transport documents",
      "Preparation and coordination of customs declaration inputs and tariff (HS) verification",
      "Coordination during customs document checks, scanning, or physical verification",
      "Guidance on statutory duty payment workflows and shipping line delivery order steps",
      "Structured status communication until cargo is released for collection or onward delivery",
    ],
    exclusionsAndThirdParties:
      "Customs duty assessments, inspection selections, and final release decisions are made exclusively by Kenya Revenue Authority (KRA) and relevant government agencies. Port terminal charges and shipping line fees are set by third-party carriers and terminal operators.",
    processSteps: [
      {
        title: "Share shipment & document copies",
        detail: "Send your commercial invoice, packing list, and Bill of Lading or Air Waybill before arrival where possible.",
      },
      {
        title: "Pre-arrival consistency check",
        detail: "Our team reviews commodity descriptions, weights, and permit requirements to flag gaps early.",
      },
      {
        title: "Declaration & duty coordination",
        detail: "Entries are prepared for customs processing and statutory duty amounts are communicated for settlement.",
      },
      {
        title: "Verification & port release",
        detail: "If selected for inspection or scanning, coordination is handled through to customs release and delivery order.",
      },
    ],
    informationNeeded: [
      "Plain-language cargo description and approximate value/volume",
      "Origin country/port and transport mode (sea or air)",
      "Shipment status (not yet shipped, in transit, or arrived at Mombasa)",
      "Available documents (Commercial Invoice, Packing List, Bill of Lading / AWB)",
    ],
    documentsUsuallyRequested: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading or Air Waybill",
      "Import Declaration Form (IDF) where applicable",
      "Certificate of Conformity (PVoC) or product-specific permits where applicable",
      "Marine Insurance Certificate where applicable",
    ],
    factorsAffectingCostTime: [
      "Statutory import duties, VAT, and levies assessed by KRA based on HS code and customs value",
      "Shipping line local charges, container deposits, and port/terminal handling charges",
      "Whether customs or partner agencies select the consignment for scanning or physical verification",
      "Completeness and accuracy of pre-arrival commercial documentation",
    ],
    faqs: [
      {
        question: "Do you guarantee a fixed clearance duration?",
        answer:
          "No. Clearance duration depends on your cargo, document completeness, customs verification selection, duty settlement, and current customs requirements.",
      },
      {
        question: "When should I send my import documents?",
        answer:
          "Send copies as early as possible before the vessel arrives at Mombasa so discrepancies or missing permits can be identified before port storage days start.",
      },
      {
        question: "Can you advise if I am unsure of my HS tariff code?",
        answer:
          "Share your product specifications and commercial invoice; our team reviews classification guidance, though final tariff determination rests with customs authorities.",
      },
    ],
    relatedGuideSlug: "understanding-customs-clearance-stages-kenya",
    relatedGuideTitle: "Understanding the Stages of Import Customs Clearance in Kenya",
    ownerVerificationNote:
      "OC-02: Confirm whether SAM KN CARGO holds its own current KRA customs agent licence or executes declarations through a licensed partner.",
  },
  {
    slug: "freight-forwarding",
    serviceType: "FREIGHT_FORWARDING",
    seoTitle: "Freight Forwarding Coordination in Kenya | SAM KN CARGO",
    seoDescription:
      "Coordinated sea, air, and multimodal cargo movement connecting international origins with Mombasa and East African destinations.",
    h1: "Freight Forwarding Coordination",
    shortSummary:
      "Structured coordination of cargo movement, carrier options, and documentation connecting origin to Mombasa.",
    intro:
      "Moving cargo internationally involves aligning carrier schedules, Incoterms, export paperwork, and destination clearance. SAM KN CARGO coordinates freight forwarding arrangements so your shipping and Mombasa clearance steps stay aligned under one point of contact.",
    whoItHelps: [
      "Businesses sourcing commercial goods overseas who want coordinated origin-to-Mombasa planning",
      "Traders comparing sea freight (FCL/LCL) versus air freight for urgent or sensitive cargo",
      "Importers seeking one point of communication across freight coordination and port clearance",
    ],
    included: [
      "Guidance on freight mode selection (sea vs. air) based on cargo volume and urgency",
      "Coordination of carrier bookings and shipping schedules through confirmed carrier/partner networks",
      "Alignment of Bill of Lading / Air Waybill instructions before departure",
      "Handover into destination customs clearance and inland delivery coordination",
    ],
    exclusionsAndThirdParties:
      "International sea and air linehaul is operated by third-party shipping lines, airlines, and overseas partner agents. Supported origin/destination corridors and carrier arrangements are confirmed per shipment enquiry.",
    processSteps: [
      {
        title: "Submit route & cargo specs",
        detail: "Share origin, destination, cargo type, weight/dimensions, ready date, and Incoterms if known.",
      },
      {
        title: "Mode & schedule review",
        detail: "We review suitable sea, air, or multimodal options and advise on documentation needed before dispatch.",
      },
      {
        title: "Booking & document alignment",
        detail: "Carrier space is coordinated and draft transport documents are checked prior to shipment.",
      },
      {
        title: "Arrival & clearance handover",
        detail: "Once dispatched, arrival documentation feeds directly into destination customs clearance.",
      },
    ],
    informationNeeded: [
      "Origin city/port and intended destination",
      "Cargo description, approximate dimensions, and gross weight or CBM",
      "Cargo ready date and agreed Incoterms (e.g., EXW, FOB, CIF) if known",
      "Any special handling considerations (e.g., fragile, temperature-sensitive, or hazardous)",
    ],
    documentsUsuallyRequested: [
      "Commercial Invoice and Packing List",
      "Shipper / supplier contact details (for EXW/FOB coordination)",
      "Material Safety Data Sheet (MSDS) if applicable for chemical or battery cargo",
    ],
    factorsAffectingCostTime: [
      "Carrier freight rates, seasonal capacity, fuel/bunker surcharges, and routing",
      "Agreed Incoterms determining which charges belong to the supplier versus the buyer",
      "Transit times vary by carrier schedules, transshipment ports, weather, and customs checks",
    ],
    faqs: [
      {
        question: "What is the difference between freight forwarding and customs clearing?",
        answer:
          "Freight forwarding coordinates the physical movement of cargo with carriers from origin to destination, while customs clearing handles regulatory declarations, duty coordination, and port release.",
      },
      {
        question: "Can you advise on whether to ship by sea or air?",
        answer:
          "Yes. Share your weight, CBM volume, and timeline target; we can outline practical trade-offs between sea and air options.",
      },
    ],
    relatedGuideSlug: "what-to-prepare-before-requesting-a-clearing-quote",
    relatedGuideTitle: "What Information to Prepare Before Requesting a Clearing and Forwarding Quote",
    ownerVerificationNote:
      "OC-03 / OC-04: Confirm active origin/destination corridors and disclose partner-agent arrangements clearly.",
  },
  {
    slug: "import-clearance",
    serviceType: "IMPORT_CLEARING",
    seoTitle: "Import Clearance Services at Mombasa Port | SAM KN CARGO",
    seoDescription:
      "Dedicated import clearance support in Mombasa for FCL containers, LCL cargo, machinery, and commercial goods entering Kenya.",
    h1: "Import Clearance at Mombasa Port",
    shortSummary:
      "End-to-end import documentation review, customs coordination, and port gate-out planning for incoming cargo.",
    intro:
      "Delayed paperwork at Mombasa Port can quickly result in demurrage and terminal storage fees. Our import clearance workflow prioritizes early pre-arrival checks so your documentation is aligned before your vessel berths.",
    whoItHelps: [
      "Kenyan importers bringing commercial inventory through Mombasa Port",
      "Regional traders across Kenya needing reliable representation at Mombasa Port",
      "First-time importers seeking clear step-by-step explanations without jargon",
    ],
    included: [
      "Pre-arrival review of supplier invoices, packing lists, and Bills of Lading",
      "Identification of common import permits or PVoC requirements prior to lodgement",
      "Customs declaration coordination and duty assessment follow-up",
      "Port inspection coordination, delivery order follow-up, and release updates",
    ],
    exclusionsAndThirdParties:
      "Not every commodity or restricted customs regime can be handled without prior compliance review. Hazardous, regulated, or special-permit cargo is assessed case by case, and referrals may be advised where specialized licences are required.",
    processSteps: [
      {
        title: "Pre-arrival document submission",
        detail: "Send draft commercial documents as soon as the shipment is dispatched.",
      },
      {
        title: "Verification of permits & values",
        detail: "Check consignee details, HS codes, and agency permits (such as KEBS/PVoC where applicable).",
      },
      {
        title: "Entry lodgement & tax settlement",
        detail: "Coordinate customs entry submission and communicate assessed statutory duties.",
      },
      {
        title: "Inspection, release & collection",
        detail: "Support verification checks, shipping line release, and port gate-out coordination.",
      },
    ],
    informationNeeded: [
      "Cargo description and whether goods are commercial, vehicles, or personal effects",
      "Bill of Lading / Air Waybill status and expected vessel arrival date",
      "Final delivery destination within Kenya or regional transit",
    ],
    documentsUsuallyRequested: [
      "Commercial Invoice & Packing List",
      "Original or Telex Release Bill of Lading / Air Waybill",
      "IDF / PVoC Certificate of Conformity where required",
      "KRA PIN and company/individual identification details as required by regulations",
    ],
    factorsAffectingCostTime: [
      "KRA duty, VAT, IDF, and Railway Development Levy (RDL) as applicable under current tariff laws",
      "Free-day limits set by shipping lines and KPA/CFS storage tariffs",
      "Accuracy of supplier documentation (avoiding Bill of Lading amendments)",
    ],
    faqs: [
      {
        question: "What happens if my supplier made an error on the Bill of Lading?",
        answer:
          "Raise it immediately during pre-arrival review so a shipping line manifest amendment can be requested before customs lodgement.",
      },
      {
        question: "Do you handle personal effects as well as commercial cargo?",
        answer:
          "Share details of your household goods or personal consignment in the quote form; eligibility depends on current customs rules and documentation.",
      },
    ],
    relatedGuideSlug: "avoiding-avoidable-port-delays-and-demurrage-mombasa",
    relatedGuideTitle: "Common Information Gaps That Cause Port Delays and Demurrage at Mombasa",
  },
  {
    slug: "port-to-door-logistics",
    serviceType: "PORT_TO_DOOR_LOGISTICS",
    seoTitle: "Port-to-Door Logistics Coordination | SAM KN CARGO",
    seoDescription:
      "Inland transport and delivery coordination from Mombasa Port to key destinations across Kenya.",
    h1: "Port-to-Door Logistics Coordination",
    shortSummary:
      "Coordinated handover from Mombasa port release to inland road or rail transport toward your destination.",
    intro:
      "Once cargo clears customs at Mombasa, arranging timely loading and inland movement prevents post-release storage delays. SAM KN CARGO coordinates port gate-out and onward transport planning alongside your clearance file.",
    whoItHelps: [
      "Importers in Mombasa and commercial centres across Kenya",
      "Businesses preferring one coordinator from port clearance through warehouse delivery",
    ],
    included: [
      "Alignment of port release timing with truck or transport booking",
      "Loading and gate-out coordination from port or Container Freight Station (CFS)",
      "Empty container return coordination where applicable",
    ],
    exclusionsAndThirdParties:
      "Inland road haulage and delivery arrangements are coordinated per shipment scope using approved transport arrangements after port or CFS release.",
    processSteps: [
      {
        title: "Confirm delivery location & access",
        detail: "Provide destination town, offloading facilities, and container return instructions.",
      },
      {
        title: "Pre-book transport against release",
        detail: "Coordinate transport availability as customs and shipping line release nears completion.",
      },
      {
        title: "Port loading & dispatch",
        detail: "Complete port gate-out formalities and dispatch cargo to the agreed destination.",
      },
      {
        title: "Delivery & container return",
        detail: "Confirm offloading and coordinate empty container return within shipping line deadlines.",
      },
    ],
    informationNeeded: [
      "Container size/weight or loose cargo dimensions",
      "Exact delivery town and offloading requirements",
      "Whether empty container return to Mombasa is required",
    ],
    documentsUsuallyRequested: [
      "Port Release / Delivery Order",
      "Gate Pass and customs release documentation",
    ],
    factorsAffectingCostTime: [
      "Distance, cargo weight, container size, and road/corridor transit conditions",
      "Offloading waiting time and empty container return schedules",
    ],
    faqs: [
      {
        question: "How is inland road transport arranged after Mombasa port release?",
        answer:
          "Once cargo clears customs and shipping line release, we coordinate loading and dispatch from the port or Container Freight Station to your agreed destination.",
      },
    ],
    relatedGuideSlug: "what-to-prepare-before-requesting-a-clearing-quote",
    relatedGuideTitle: "What Information to Prepare Before Requesting a Clearing and Forwarding Quote",
    ownerVerificationNote:
      "OC-04: State explicitly whether inland transport is company-owned or subcontracted through vetted hauliers.",
  },
  {
    slug: "export-clearance",
    serviceType: "EXPORT_FORWARDING",
    seoTitle: "Export Forwarding & Documentation Support | SAM KN CARGO",
    seoDescription:
      "Export customs documentation, booking coordination, and Bill of Lading support from Mombasa, Kenya.",
    h1: "Export Forwarding & Documentation Support",
    shortSummary:
      "Export documentation checks, customs clearance, and vessel/air booking coordination for outbound cargo.",
    intro:
      "Exporters rely on accurate shipping documents and timely vessel loading so Bills of Lading or Air Waybills are issued cleanly without delaying trade settlement.",
    whoItHelps: [
      "Kenyan exporters shipping agricultural, manufactured, or commercial goods overseas",
      "Businesses needing coordinated export customs entries and port stuffing/loading support",
    ],
    included: [
      "Review of export commercial invoices, packing lists, and applicable export permits",
      "Coordination of export customs entries and port/carrier handoff",
      "Follow-up on draft and final Bill of Lading / Air Waybill issuance",
    ],
    exclusionsAndThirdParties:
      "Publish and link this page in main navigation only after management confirms active export service delivery and supported commodities/destinations (OC-03).",
    processSteps: [
      {
        title: "Confirm commodity & destination rules",
        detail: "Review export permits, phytosanitary/origin certificates, and carrier cut-off dates.",
      },
      {
        title: "Booking & container/space allocation",
        detail: "Coordinate carrier booking aligned with your cargo ready date.",
      },
      {
        title: "Export clearance & loading",
        detail: "Complete export entry formalities and terminal handover before carrier cut-off.",
      },
      {
        title: "Transport document issuance",
        detail: "Verify final Bill of Lading or Air Waybill details against your commercial documents.",
      },
    ],
    informationNeeded: [
      "Commodity description, HS code if known, and export destination country",
      "Target shipment date and volume/weight",
      "Carrier booking status or Incoterms",
    ],
    documentsUsuallyRequested: [
      "Export Commercial Invoice & Packing List",
      "Certificate of Origin / Phytosanitary or sector permits where required",
      "Shipping Instructions for Bill of Lading preparation",
    ],
    factorsAffectingCostTime: [
      "Carrier sailing/flight schedules and terminal cut-off deadlines",
      "Regulatory export certificates required for specific commodities",
    ],
    faqs: [
      {
        question: "Do you handle all export commodities?",
        answer:
          "No. Certain controlled or specialized commodities require specific regulatory permits. Share your commodity details so our team can confirm capability or advise.",
      },
    ],
    relatedGuideSlug: "what-to-prepare-before-requesting-a-clearing-quote",
    relatedGuideTitle: "What Information to Prepare Before Requesting a Clearing and Forwarding Quote",
    requiresFlag: "enableExportPage",
    ownerVerificationNote:
      "OC-03: Feature-flagged pending management confirmation of active export service scope.",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICE_DEFINITIONS.find((s) => s.slug === slug);
}
