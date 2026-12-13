export interface VisualCardMedia {
  image: string;
  alt: string;
  badge: string;
}

export const SERVICE_MEDIA: Record<string, VisualCardMedia> = {
  "customs-clearance": {
    image: "/images/operations-customs-team.jpg",
    alt: "Clearing coordinators reviewing customs manifests and checklists beside Mombasa container stacks",
    badge: "KRA iCMS • Pre-Arrival",
  },
  "freight-forwarding": {
    image: "/images/gateway-air-corridor.jpg",
    alt: "Container truck on coastal port access road with cargo aircraft in the sky",
    badge: "Sea & Air Coordination",
  },
  "import-clearance": {
    image: "/images/gateway-kilindini-port.jpg",
    alt: "Container vessel berthed under ship-to-shore gantry cranes at a coastal terminal",
    badge: "Kilindini & CFS Release",
  },
  "port-to-door-logistics": {
    image: "/images/gateway-cfs-yard.jpg",
    alt: "Reach-stacker handling containers inside a busy Container Freight Station yard",
    badge: "Yard Loading & Haulage",
  },
  "export-clearance": {
    image: "/images/hero-port-maritime.jpg",
    alt: "Container vessel and maritime terminal cranes at dusk",
    badge: "Export Entry & Handover",
  },
};

export const ARTICLE_MEDIA: VisualCardMedia[] = [
  {
    image: "/images/operations-customs-team.jpg",
    alt: "Customs coordinators verifying import shipment documents",
    badge: "Documentation Guide",
  },
  {
    image: "/images/gateway-kilindini-port.jpg",
    alt: "Container terminal gantry cranes servicing an ocean vessel",
    badge: "Clearance Stages",
  },
  {
    image: "/images/gateway-cfs-yard.jpg",
    alt: "Ordered container stacks inside a coastal CFS yard",
    badge: "Port & CFS Guide",
  },
  {
    image: "/images/gateway-air-corridor.jpg",
    alt: "Container truck and cargo aircraft representing sea-air corridor logistics",
    badge: "Quote & Incoterms",
  },
  {
    image: "/images/hero-port-maritime.jpg",
    alt: "Maritime container port terminal at sunset",
    badge: "Importer Briefing",
  },
];
