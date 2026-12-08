import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const apiInternalUrl = process.env.API_INTERNAL_URL ?? "http://localhost:4000";

export default function nextConfig(phase: string): NextConfig {
  return {
    distDir:
      process.env.NEXT_DIST_DIR ||
      (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
    transpilePackages: ["@samkn/ui", "@samkn/contracts", "@samkn/seo", "@samkn/shared"],
    images: {
      formats: ["image/avif", "image/webp"],
    },
    async rewrites() {
      return [
        {
          source: "/api/:path*",
          destination: `${apiInternalUrl}/api/:path*`,
        },
      ];
    },
    async redirects() {
      return [
        { source: "/request-a-quote", destination: "/quote", permanent: true },
        { source: "/track-shipment", destination: "/tracking", permanent: true },
        { source: "/insights", destination: "/resources", permanent: true },
        { source: "/insights/:slug", destination: "/resources/:slug", permanent: true },
        { source: "/privacy", destination: "/privacy-policy", permanent: true },
        { source: "/services/import", destination: "/services/import-clearance", permanent: true },
        { source: "/services/export", destination: "/services/export-clearance", permanent: true },
      ];
    },
  };
}
