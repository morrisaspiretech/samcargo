import type { Metadata } from "next";
import Link from "next/link";
import { fetchPublicFaqs } from "@/lib/site-config";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about customs clearing, freight documents, charges, and timeframes in Mombasa, Kenya.",
};

export default async function FaqsPage() {
  const faqs = await fetchPublicFaqs();
  const categories = Array.from(new Set(faqs.map((f) => f.category)));

  return (
    <>
      <PageHeroBanner
        eyebrow="Frequently Asked Questions"
        title="Answers on Documents, Duties & Port Release"
        description="Practical guidance on requesting quotes, preparing commercial documents, statutory charges, and Mombasa clearance stages. Exact requirements depend on your cargo and current customs rules."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn max-w-4xl space-y-8">
          {categories.map((category) => (
            <section key={category}>
              <h2 className="mb-3 text-xl font-bold text-[#0B2348]">{category}</h2>
              <FaqAccordion items={faqs.filter((f) => f.category === category)} />
            </section>
          ))}

          <div className="rounded-2xl bg-[#0B2348] p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-lg font-bold">Still have a shipment-specific question?</h2>
              <p className="mt-1 text-sm text-slate-200">
                Send your details via our quote form or contact page.
              </p>
            </div>
            <Link
              href="/quote"
              className="btn-tactile mt-4 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] sm:mt-0"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
