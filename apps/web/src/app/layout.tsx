import type { Metadata } from "next";
import localFont from "next/font/local";
import NextTopLoader from "nextjs-toploader";
import "@samkn/ui/tokens.css";
import "./globals.css";
import { fetchPublicSiteConfig, SITE_URL } from "@/lib/site-config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/JsonLd";
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from "@samkn/seo";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SAM KN CARGO | Clearing, Forwarding & Logistics in Mombasa, Kenya",
    template: "%s | SAM KN CARGO",
  },
  description:
    "Clearing, freight forwarding, and logistics coordination in Mombasa, Kenya. Request a shipment assessment or call 0797577032.",
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "SAM KN CARGO",
    title: "SAM KN CARGO | Clearing, Forwarding & Logistics in Mombasa",
    description:
      "Clearing, freight forwarding, and logistics coordination in Mombasa, Kenya.",
    images: [
      {
        url: "/images/samkn-official-logo.jpg",
        width: 1024,
        height: 512,
        alt: "SAM KN CARGO — Moving Cargo, Connecting Businesses",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await fetchPublicSiteConfig();

  return (
    <html lang="en" className={inter.className}>
      <body className="flex min-h-screen flex-col bg-white text-[#202A36] antialiased">
        <NextTopLoader
          color="#F2A900"
          initialPosition={0.12}
          crawlSpeed={180}
          height={3}
          crawl={true}
          showSpinner={true}
          easing="ease"
          speed={220}
          shadow="0 0 10px #F2A900,0 0 5px #F2A900"
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#F2A900] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#0B2348]"
        >
          Skip to main content
        </a>

        <JsonLd
          data={buildOrganizationJsonLd({
            siteUrl: SITE_URL,
            name: config.companyDisplayName,
            telephone: config.phoneHref,
            email: config.emailAddress,
            address: config.officeAddress,
          })}
        />
        <JsonLd data={buildWebsiteJsonLd(SITE_URL, config.companyDisplayName)} />

        <SiteHeader config={config} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter config={config} />
        <BackToTop hasWhatsApp={config.enableWhatsApp} />
        <FloatingWhatsApp config={config} />
      </body>
    </html>
  );
}
