import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Calendar, ExternalLink, Phone, UserCheck } from "lucide-react";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@samkn/seo";
import { formatNairobiDateTime } from "@samkn/shared";
import {
  FALLBACK_ARTICLES,
  fetchPublicArticleBySlug,
  fetchPublicSiteConfig,
  SITE_URL,
} from "@/lib/site-config";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return FALLBACK_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchPublicArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

interface ParsedSection {
  heading: string | null;
  paragraphs: string[];
}

function parseArticleSections(body: string): ParsedSection[] {
  const blocks = body.split("\n\n").filter(Boolean);
  const sections: ParsedSection[] = [];
  let current: ParsedSection = { heading: null, paragraphs: [] };

  for (const block of blocks) {
    if (block.startsWith("## ")) {
      if (current.heading || current.paragraphs.length > 0) {
        sections.push(current);
      }
      current = {
        heading: block.replace(/^##\s+/, ""),
        paragraphs: [],
      };
    } else {
      current.paragraphs.push(block);
    }
  }
  if (current.heading || current.paragraphs.length > 0) {
    sections.push(current);
  }
  return sections;
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, config] = await Promise.all([
    fetchPublicArticleBySlug(slug),
    fetchPublicSiteConfig(),
  ]);

  if (!article) {
    notFound();
  }

  const sections = parseArticleSections(article.body);
  const introSection = sections.find((s) => s.heading === null);
  const numberedSections = sections.filter((s) => s.heading !== null);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(SITE_URL, [
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: article.title, path: `/resources/${article.slug}` },
        ])}
      />
      <JsonLd
        data={buildArticleJsonLd({
          siteUrl: SITE_URL,
          path: `/resources/${article.slug}`,
          title: article.title,
          description: article.excerpt,
          authorName: article.authorName,
          publishedAt: article.publishedAt ?? article.updatedAt,
          updatedAt: article.updatedAt,
          publisherName: config.companyDisplayName,
        })}
      />

      {/* Navy Editorial Header */}
      <section className="bg-[#0B2348] py-10 text-white sm:py-14">
        <div className="container-samkn max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-300">
            <Link href="/" className="hover:text-[#F2A900]">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/resources" className="hover:text-[#F2A900]">
              Resources
            </Link>{" "}
            / <span className="text-[#F2A900]">Guide</span>
          </nav>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#F2A900]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {article.reviewerName || "Practical Guide"}
          </div>

          <h1 className="mt-3 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
            {article.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5">
              <UserCheck className="h-3.5 w-3.5 text-[#F2A900]" aria-hidden="true" />
              {article.authorName}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#F2A900]" aria-hidden="true" />
              Updated {formatNairobiDateTime(article.updatedAt)} EAT
            </span>
          </div>
        </div>
      </section>

      {/* Structured 2-Column Content */}
      <div className="bg-[#F2F5F9] py-10 sm:py-14">
        <div className="container-samkn max-w-5xl grid grid-cols-1 gap-8 lg:grid-cols-12">
          <article className="space-y-5 lg:col-span-8">
            {introSection ? (
              <div className="rounded-2xl border border-[#D8E0EB] border-l-4 border-l-[#F2A900] bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B2348]">
                  Overview
                </p>
                <div className="mt-2 space-y-3 text-base leading-relaxed text-[#202A36]">
                  {introSection.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="space-y-4">
              {numberedSections.map((section, idx) => (
                <section
                  key={section.heading ?? idx}
                  className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#F2A900]/70 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2348] text-xs font-bold text-[#F2A900]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <h2 className="text-lg font-bold text-[#0B2348] sm:text-xl">
                        {section.heading}
                      </h2>
                      <div className="mt-2 space-y-3 text-sm leading-relaxed text-[#202A36] sm:text-base">
                        {section.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </article>

          {/* Sticky Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl bg-[#071A35] p-6 text-white shadow-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F2A900]">
                Need Shipment Advice?
              </p>
              <h2 className="mt-2 text-lg font-bold">
                Discuss Your Cargo With Our Mombasa Team
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Share your cargo description and documents on hand so we can outline the next steps.
              </p>
              <div className="mt-5 space-y-2.5">
                <Link
                  href="/quote"
                  className="btn-tactile group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-4 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
                >
                  Request a Quote
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={`tel:${config.phoneHref}`}
                  className="btn-tactile inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#F2A900]" aria-hidden="true" />
                  Call {config.phoneDisplay}
                </a>
              </div>
            </div>

            {article.sourceLinks && article.sourceLinks.length > 0 ? (
              <div className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#0B2348]">
                  Official Sources &amp; References
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {article.sourceLinks.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0B2348] hover:text-[#D99600] hover:underline"
                      >
                        {src.label}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[#F2F5F9] pt-3 text-xs leading-relaxed text-[#4E5968]">
                  General educational guidance only; always confirm current KRA/KEBS requirements
                  for your specific commodity.
                </p>
              </div>
            ) : null}

            <div className="rounded-2xl border border-[#D8E0EB] bg-white p-5">
              <Link
                href="/resources"
                className="text-sm font-bold text-[#0B2348] hover:text-[#D99600]"
              >
                ← Browse All Clearing Guides
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
