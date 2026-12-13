export interface VisualCardMedia {
  image: string;
  alt: string;
  badge: string;
  imagePosition?: string;
}

export const SERVICE_MEDIA: Record<string, VisualCardMedia> = {
  "customs-clearance": {
    image: "/images/service-customs-desk.jpg",
    alt: "Organized customs dossier folders, binders, stamp pad, and laptop at a sunlit Mombasa clearing desk",
    badge: "KRA iCMS • Pre-Arrival",
  },
  "freight-forwarding": {
    image: "/images/service-freight-vessel.jpg",
    alt: "Ocean container cargo ship loaded with containers underway across coastal waters",
    badge: "Sea & Air Coordination",
  },
  "import-clearance": {
    image: "/images/service-import-inspection.jpg",
    alt: "Open 40ft container inspection at port quay with logistics inspectors checking cargo manifests",
    badge: "Kilindini & CFS Release",
    imagePosition: "object-[50%_20%]",
  },
  "port-to-door-logistics": {
    image: "/images/service-port-delivery.jpg",
    alt: "Container semi-trucks departing a coastal port terminal gate onto a dispatch highway",
    badge: "Yard Loading & Haulage",
  },
  "export-clearance": {
    image: "/images/gateway-kilindini-port.jpg",
    alt: "Ship-to-shore gantry cranes servicing a berthed export container vessel",
    badge: "Export Entry & Handover",
  },
};

export const ARTICLE_MEDIA_BY_SLUG: Record<string, VisualCardMedia> = {
  "what-to-prepare-before-requesting-a-clearing-quote": {
    image: "/images/guide-documents-prep.jpg",
    alt: "Tidy shipment dossier folders, passport wallet, calculator, and laptop on an office desk",
    badge: "Pre-Quote Checklist",
  },
  "understanding-customs-clearance-stages-kenya": {
    image: "/images/guide-vehicles-machinery.jpg",
    alt: "Coastal port terminal cranes, container stacks, and vehicles awaiting customs release",
    badge: "Clearance Stages",
  },
  "avoiding-avoidable-port-delays-and-demurrage-mombasa": {
    image: "/images/gateway-cfs-yard.jpg",
    alt: "Container Freight Station storage stacks and reach-stacker yard operations",
    badge: "Demurrage Prevention",
  },
  "understanding-kra-icms-idf-and-kebs-pvoc-kenya": {
    image: "/images/service-customs-desk.jpg",
    alt: "Customs entry binders and clearing desk folders ready for KRA iCMS lodgement",
    badge: "iCMS & KEBS PVoC",
  },
  "how-to-compare-freight-and-clearing-quotes-fairly": {
    image: "/images/guide-air-freight.jpg",
    alt: "Cargo freighter aircraft on airport tarmac loading palletized air shipments",
    badge: "Quote & Incoterms",
  },
};

export const ARTICLE_MEDIA_FALLBACKS: VisualCardMedia[] = Object.values(ARTICLE_MEDIA_BY_SLUG);

export function getArticleMedia(slug: string, idx: number): VisualCardMedia {
  return (
    ARTICLE_MEDIA_BY_SLUG[slug] ??
    ARTICLE_MEDIA_FALLBACKS[idx % ARTICLE_MEDIA_FALLBACKS.length]!
  );
}
