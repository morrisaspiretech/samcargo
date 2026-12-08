import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, CheckCircle2, ClipboardCheck, MapPin, ShieldCheck } from "lucide-react";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "About SAM KN CARGO",
  description:
    "Learn about SAM KN CARGO in Mombasa, Kenya — our clearing, forwarding, and logistics focus, values, and growing team.",
};

export default async function AboutPage() {
  const config = await fetchPublicSiteConfig();

  const commitments = [
    {
      icon: ClipboardCheck,
      title: "Pre-Arrival Accuracy",
      desc: "Checking commercial invoices, packing lists, and transport documents before submission rather than reacting after storage charges accrue.",
    },
    {
      icon: CheckCircle2,
      title: "Clear Communication",
      desc: "Giving clients honest updates on documentation status, regulatory inspections, and what inputs are needed next.",
    },
    {
      icon: ShieldCheck,
      title: "Regulatory Honesty",
      desc: "Explaining clearly what SAM KN CARGO coordinates versus what depends on Kenya Revenue Authority (KRA), port operators, and shipping lines.",
    },
    {
      icon: MapPin,
      title: "Mombasa Ground Presence",
      desc: "Operating close to the Port of Mombasa, Container Freight Stations, and shipping line offices to resolve queries promptly.",
    },
  ];

  return (
    <>
      <PageHeroBanner
        eyebrow="About SAM KN CARGO"
        title="Clearing, Forwarding & Logistics Support Based in Mombasa"
        description={`Focused on helping importers, traders, and businesses move cargo through ${config.locationLabel} with accurate documentation, clear communication, and reliable coordination.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn max-w-5xl space-y-10">
          <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-[#071A35] p-6 text-white shadow-sm md:col-span-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F2A900]">
                Our Commitment
              </p>
              <p className="mt-3 text-lg font-medium leading-relaxed text-white">
                To provide transparent, well-documented clearing and forwarding coordination that
                reduces avoidable paperwork delays and keeps clients informed at every stage.
              </p>
              {config.legalEntityName ? (
                <p className="mt-4 text-xs text-slate-300">
                  Registered Legal Entity: {config.legalEntityName}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
              <div>
                <Briefcase className="h-6 w-6 text-[#F2A900]" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-bold text-[#0B2348]">Growing Team</h2>
                <p className="mt-1.5 text-sm text-[#4E5968]">
                  Expanding clearing, operations, documentation, accounts, and client service roles
                  in Mombasa.
                </p>
              </div>
              <Link
                href="/careers"
                className="btn-tactile mt-4 inline-flex items-center justify-center rounded-lg bg-[#0B2348] px-4 py-2 text-xs font-bold text-white hover:bg-[#071A35]"
              >
                View Open Positions →
              </Link>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#0B2348]">Behaviours We Commit To</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {commitments.map((item) => (
                <div key={item.title} className="card-interactive p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2348] text-[#F2A900]">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0B2348]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4E5968]">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0B2348] p-6 text-white sm:p-8">
            <div>
              <h2 className="text-xl font-bold">Ready to discuss a shipment?</h2>
              <p className="mt-1 text-sm text-slate-200">
                Share your shipment details or call us directly on {config.phoneDisplay}.
              </p>
            </div>
            <Link
              href="/quote"
              className="btn-tactile inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
