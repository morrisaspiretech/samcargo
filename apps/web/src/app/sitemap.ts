import type { MetadataRoute } from "next";
import {
  fetchPublicArticles,
  fetchPublicSiteConfig,
  SITE_URL,
} from "@/lib/site-config";
import { SERVICE_DEFINITIONS } from "@/lib/services-data";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [config, articles] = await Promise.all([
    fetchPublicSiteConfig(),
    fetchPublicArticles(),
  ]);

  const now = new Date();
  const staticPaths = [
    "/",
    "/about",
    "/services",
    "/how-it-works",
    "/resources",
    "/faqs",
    "/careers",
    "/quote",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cookies",
    ...(config.enablePublicTracking ? ["/tracking"] : []),
  ];

  const servicePaths = SERVICE_DEFINITIONS.filter(
    (s) => !s.requiresFlag || config[s.requiresFlag]
  ).map((s) => `/services/${s.slug}`);

  const articlePaths = articles.map((a) => `/resources/${a.slug}`);

  return [...staticPaths, ...servicePaths, ...articlePaths].map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services") ? 0.9 : 0.7,
  }));
}
