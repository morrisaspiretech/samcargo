import type { Metadata } from "next";
import { OwnerConfirmCallout } from "@samkn/ui";
import { fetchPublicSiteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How SAM KN CARGO collects, uses, and protects enquiry and contact personal data under the Kenya Data Protection Act, 2019.",
};

export default async function PrivacyPolicyPage() {
  const config = await fetchPublicSiteConfig();

  return (
    <div className="py-12 sm:py-16">
      <article className="container-samkn max-w-3xl space-y-6 text-sm leading-relaxed text-[#202A36]">
        <header className="border-b border-[#D8E0EB] pb-5">
          <h1 className="text-3xl font-bold text-[#0B2348]">Privacy Policy</h1>
          <p className="mt-2 text-xs text-[#4E5968]">
            Effective Date: Draft Template (December 2026) — Subject to Legal &amp; Owner Sign-Off
          </p>
        </header>

        <OwnerConfirmCallout code="OC-10 Legal Review Gate">
          Before public launch, management and legal counsel must confirm the Data Controller legal
          entity name, ODPC contact email, retention periods, and lawful basis statements.
        </OwnerConfirmCallout>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2348]">1. Who We Are</h2>
          <p>
            This website is operated by{" "}
            <strong>{config.legalEntityName ?? config.companyDisplayName}</strong>, based in{" "}
            {config.locationLabel}. For privacy enquiries, contact{" "}
            {config.privacyContactEmail ?? config.emailAddress ?? config.phoneDisplay}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2348]">2. Information We Collect</h2>
          <p>
            When you submit a quote enquiry, contact form, or career application, we collect the
            contact details (name, company name, telephone number, email address) and shipment or
            application descriptions you choose to provide, alongside consent timestamp records.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2348]">3. Purpose and Lawful Basis</h2>
          <p>
            We process your information to evaluate your shipment enquiry, prepare requested
            quotations, communicate regarding your consignment or application, and maintain internal
            audit and service records in accordance with the Kenyan Data Protection Act, 2019.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2348]">4. Sharing and Retention</h2>
          <p>
            Enquiry records are accessible only to authorised staff and supporting infrastructure
            providers (hosting and transactional email delivery) strictly as needed to respond to
            your request. Retention durations are governed by commercial and statutory obligations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0B2348]">5. Your Rights</h2>
          <p>
            Under the Kenyan Data Protection Act, 2019, you may request access to, correction of, or
            deletion of your personal data held by us, subject to legal retention requirements.
          </p>
        </section>
      </article>
    </div>
  );
}
