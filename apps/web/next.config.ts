import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const apiInternalUrl = process.env.API_INTERNAL_URL ?? "http://localhost:4000";
const isStaticExport = process.env.STATIC_EXPORT === "true";

export default function nextConfig(phase: string): NextConfig {
  const config: NextConfig = {
    distDir:
      process.env.NEXT_DIST_DIR ||
      (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
    transpilePackages: ["@samkn/ui", "@samkn/contracts", "@samkn/seo", "@samkn/shared"],
    images: isStaticExport
      ? { unoptimized: true }
      : {
          formats: ["image/avif", "image/webp"],
        },
  };

  if (isStaticExport) {
    config.output = "export";
    config.trailingSlash = true;
    return config;
  }

  config.rewrites = async () => [
    {
      source: "/api/:path*",
      destination: `${apiInternalUrl}/api/:path*`,
    },
  ];

  config.redirects = async () => [
    { source: "/request-a-quote", destination: "/quote", permanent: true },
    { source: "/track-shipment", destination: "/tracking", permanent: true },
    { source: "/insights", destination: "/resources", permanent: true },
    { source: "/insights/:slug", destination: "/resources/:slug", permanent: true },
    { source: "/privacy", destination: "/privacy-policy", permanent: true },
    { source: "/services/import", destination: "/services/import-clearance", permanent: true },
    { source: "/services/export", destination: "/services/export-clearance", permanent: true },
  ];

  return config;
}
