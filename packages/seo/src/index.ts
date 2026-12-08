export interface SeoMetaInput {
  siteUrl: string;
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
}

export function buildCanonicalUrl(siteUrl: string, path: string): string {
  const cleanBase = siteUrl.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath === "/" ? cleanBase : `${cleanBase}${cleanPath}`;
}

export function buildOrganizationJsonLd(params: {
  siteUrl: string;
  name: string;
  telephone: string;
  email?: string | null;
  address?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: params.name,
    url: params.siteUrl,
    telephone: params.telephone,
    ...(params.email ? { email: params.email } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mombasa",
      addressCountry: "KE",
      ...(params.address ? { streetAddress: params.address } : {}),
    },
  };
}

export function buildWebsiteJsonLd(siteUrl: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url: siteUrl,
  };
}

export function buildBreadcrumbJsonLd(
  siteUrl: string,
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(siteUrl, item.path),
    })),
  };
}

export function buildServiceJsonLd(params: {
  siteUrl: string;
  path: string;
  name: string;
  description: string;
  providerName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    url: buildCanonicalUrl(params.siteUrl, params.path),
    areaServed: {
      "@type": "Country",
      name: "Kenya",
    },
    provider: {
      "@type": "Organization",
      name: params.providerName,
      url: params.siteUrl,
    },
  };
}

export function buildArticleJsonLd(params: {
  siteUrl: string;
  path: string;
  title: string;
  description: string;
  authorName: string;
  publishedAt: string;
  updatedAt: string;
  publisherName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: buildCanonicalUrl(params.siteUrl, params.path),
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    author: {
      "@type": "Person",
      name: params.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: params.publisherName,
    },
  };
}
