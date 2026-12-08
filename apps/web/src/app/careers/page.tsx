import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { CareersApplyForm } from "@/components/CareersApplyForm";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Careers at SAM KN CARGO",
  description:
    "Explore clearing, forwarding, operations, documentation, accounts, and administration career opportunities in Mombasa.",
};

const POSITIONS = [
  {
    title: "Clearing & Forwarding Manager",
    location: "Mombasa, Kenya",
    summary: "Lead clearing operations, compliance coordination, and client service delivery.",
  },
  {
    title: "Operations Manager",
    location: "Mombasa, Kenya",
    summary: "Oversee port workflows, transport coordination, and operational turnarounds.",
  },
  {
    title: "Customs Clearance Officer",
    location: "Mombasa, Kenya",
    summary: "Prepare and follow up on customs entries, verifications, and port release.",
  },
  {
    title: "Documentation Officer",
    location: "Mombasa, Kenya",
    summary: "Review commercial invoices, packing lists, Bills of Lading, and permits.",
  },
  {
    title: "Accounts Assistant",
    location: "Mombasa, Kenya",
    summary: "Support client invoicing, disbursements, reconciliations, and statutory records.",
  },
  {
    title: "Customer Service / Admin Officer",
    location: "Mombasa, Kenya",
    summary: "Manage incoming client enquiries, status updates, and office administration.",
  },
];

export default async function CareersPage() {
  const config = await fetchPublicSiteConfig();

  return (
    <>
      <PageHeroBanner
        eyebrow="Careers in Mombasa"
        title="Join Our Growing Team at SAM KN CARGO"
        description={`We are building an organized, responsive clearing and forwarding team based in ${config.locationLabel}. Only shortlisted candidates will be contacted.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn max-w-5xl space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-[#0B2348]">Open Positions</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {POSITIONS.map((role) => (
                <div key={role.title} className="card-interactive p-5">
                  <h3 className="text-lg font-bold text-[#0B2348]">{role.title}</h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#4E5968]">
                    <MapPin className="h-3.5 w-3.5 text-[#F2A900]" aria-hidden="true" />
                    {role.location}
                  </p>
                  <p className="mt-2 text-sm text-[#202A36]">{role.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-[#0B2348]">Submit Your Interest</h2>
            <p className="mt-1 text-sm text-[#4E5968]">
              Use the form below to submit your application details. Only shortlisted candidates
              will be contacted.
            </p>
            <div className="mt-6">
              <CareersApplyForm />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
