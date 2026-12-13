import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import { fetchPublicArticles, fetchPublicSiteConfig } from "@/lib/site-config";
import { ARTICLE_MEDIA } from "@/lib/visuals";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Resources, Guides & Checklists",
  description:
    "Practical Kenyan import, export, and customs clearance guides, checklists, and official KRA/KPA reference links.",
};

export default async function ResourcesPage() {
  const [articles, config] = await Promise.all([
    fetchPublicArticles(),
    fetchPublicSiteConfig(),
  ]);

  return (
    <>
      <PageHeroBanner
        eyebrow="Educational Resources"
        title="Clearing & Forwarding Guides for Kenya"
        description="Plain-language checklists and process guides to help importers and exporters prepare accurate documentation before cargo arrives at Mombasa."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-16">
        <div className="container-samkn max-w-5xl space-y-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, idx) => {
              const media = ARTICLE_MEDIA[idx % ARTICLE_MEDIA.length]!;
              return (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F2A900] hover:shadow-xl"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-[#071A35]">
                      <Image
                        src={media.image}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071A35]/80 via-[#071A35]/20 to-transparent" />
                      <div className="absolute left-4 top-4">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#071A35]/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#F2A900]"
                            aria-hidden="true"
                          />
                          {article.reviewerName || media.badge}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h2 className="text-lg font-bold leading-snug text-[#0B2348]">
                        <Link href={`/resources/${article.slug}`} className="hover:underline">
                          {article.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-[#E6ECF4] bg-[#F8FAFC] px-6 py-4">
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
                    <BookOpen className="h-4 w-4 text-[#0B2348]/40" aria-hidden="true" />
                  </div>
                </article>
              );
            })}
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[#071A35] text-white shadow-lg">
            <div aria-hidden="true" className="absolute inset-0">
              <Image
                src="/images/hero-port-maritime.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/95 via-[#0B2348]/85 to-[#071A35]/75" />
            </div>
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-6 p-6 sm:p-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2A900]" aria-hidden="true" />
                  Pre-Arrival Review
                </span>
                <h2 className="mt-3 text-xl font-bold">
                  Have questions about documents for your specific cargo?
                </h2>
                <p className="mt-1 text-sm text-slate-200">
                  Send your commodity details through our quote form for tailored guidance.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/quote"
                  className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${config.phoneHref}`}
                  className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
                  Call {config.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
