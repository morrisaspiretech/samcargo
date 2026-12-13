import type { Metadata } from "next";
import { ArrowRight, MapPin } from "lucide-react";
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
    dept: "Leadership",
    title: "Clearing & Forwarding Manager",
    location: "Mombasa, Kenya",
    summary: "Lead clearing operations, compliance coordination, and client service delivery.",
  },
  {
    dept: "Operations",
    title: "Operations Manager",
    location: "Mombasa, Kenya",
    summary: "Oversee port workflows, transport coordination, and operational turnarounds.",
  },
  {
    dept: "Customs",
    title: "Customs Clearance Officer",
    location: "Mombasa, Kenya",
    summary: "Prepare and follow up on customs entries, verifications, and port release.",
  },
  {
    dept: "Documentation",
    title: "Documentation Officer",
    location: "Mombasa, Kenya",
    summary: "Review commercial invoices, packing lists, Bills of Lading, and permits.",
  },
  {
    dept: "Finance",
    title: "Accounts Assistant",
    location: "Mombasa, Kenya",
    summary: "Support client invoicing, disbursements, reconciliations, and statutory records.",
  },
  {
    dept: "Client Desk",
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

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-16">
        <div className="container-samkn max-w-5xl space-y-12">
          <section>
            <div className="flex flex-col justify-between gap-4 border-b border-[#D8E0EB] pb-5 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2348]">
                  <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  6 Active Openings
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#0B2348] sm:text-3xl">
                  Open Positions
                </h2>
              </div>
              <a
                href="#apply-form"
                className="btn-tactile inline-flex items-center gap-1.5 self-start rounded-lg bg-[#0B2348] px-4 py-2 text-xs font-bold text-white hover:bg-[#F2A900] hover:text-[#0B2348] sm:self-auto"
              >
                Jump to Application Form
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {POSITIONS.map((role) => (
                <article
                  key={role.title}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2A900] hover:shadow-lg"
                >
                  <div>
                    <div className="h-1 w-full bg-[#0B2348]/10 transition-colors group-hover:bg-[#F2A900]" />
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F5F9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2348]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F2A900]"
                            aria-hidden="true"
                          />
                          {role.dept}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4E5968]">
                          <MapPin className="h-3.5 w-3.5 text-[#F2A900]" aria-hidden="true" />
                          {role.location}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-[#0B2348]">{role.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">
                        {role.summary}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-3.5">
                    <a
                      href="#apply-form"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2348] hover:text-[#D99600]"
                    >
                      Apply for This Role
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section
            id="apply-form"
            className="overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm sm:p-8"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0B2348]/15 bg-[#F2F5F9] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0B2348]">
              <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
              Direct Application
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#0B2348]">Submit Your Interest</h2>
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
