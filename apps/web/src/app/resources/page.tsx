import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { fetchPublicArticles } from "@/lib/site-config";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Resources, Guides & Checklists",
  description:
    "Practical Kenyan import, export, and customs clearance guides, checklists, and official KRA/KPA reference links.",
};

export default async function ResourcesPage() {
  const articles = await fetchPublicArticles();

  return (
    <>
      <PageHeroBanner
        eyebrow="Educational Resources"
        title="Clearing & Forwarding Guides for Kenya"
        description="Plain-language checklists and process guides to help importers and exporters prepare accurate documentation before cargo arrives at Mombasa."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn max-w-5xl space-y-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-xl"
              >
                <div>
                  <div className="h-1.5 w-full bg-[#0B2348] transition-colors group-hover:bg-[#F2A900]" />
                  <div className="p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F5F9] px-3 py-1 text-[11px] font-semibold text-[#0B2348]">
                      <BookOpen className="h-3 w-3 text-[#F2A900]" aria-hidden="true" />
                      {article.reviewerName || "Practical Guide"}
                    </span>
                    <h2 className="mt-3 text-lg font-bold leading-snug text-[#0B2348]">
                      <Link href={`/resources/${article.slug}`} className="hover:underline">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">{article.excerpt}</p>
                  </div>
                </div>
                <div className="border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-4">
                  <Link
                    href={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B2348] group-hover:text-[#D99600]"
                  >
                    Read Full Guide
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-[#0B2348] p-6 text-white sm:flex sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-lg font-bold">
                Have questions about documents for your specific cargo?
              </h2>
              <p className="mt-1 text-sm text-slate-200">
                Send your commodity details through our quote form for tailored guidance.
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
