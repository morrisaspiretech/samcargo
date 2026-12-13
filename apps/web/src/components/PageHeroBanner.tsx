import React from "react";
import Image from "next/image";
import Link from "next/link";

export interface PageHeroBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  actions?: React.ReactNode;
  children?: React.ReactNode;
}

export function PageHeroBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  children,
}: PageHeroBannerProps) {
  return (
    <section className="relative z-0 overflow-hidden bg-[#071A35] py-10 text-white sm:py-14 [clip-path:inset(0)]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 motion-reduce:absolute"
      >
        <Image
          src="/images/hero-port-maritime.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071A35]/95 via-[#0B2348]/85 to-[#071A35]/65" />
      </div>

      <div className="container-samkn relative z-10 max-w-5xl">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-3 text-xs font-medium text-slate-300">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 ? <span className="mx-1.5 text-slate-500">/</span> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#F2A900]">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#F2A900]">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        ) : null}

        <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#F2A900]" aria-hidden="true" />
          {eyebrow}
        </p>

        <h1 className="mt-2.5 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          {title}
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {description}
        </p>

        {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}

        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
