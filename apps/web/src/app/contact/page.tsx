import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@samkn/shared";
import { fetchPublicSiteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/ContactForm";
import { PageHeroBanner } from "@/components/PageHeroBanner";

export const metadata: Metadata = {
  title: "Contact SAM KN CARGO",
  description:
    "Contact SAM KN CARGO in Mombasa, Kenya by telephone (0797577032) or online enquiry form.",
};

export default async function ContactPage() {
  const config = await fetchPublicSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappInternational,
    "Hello SAM KN CARGO, I would like to enquire about a shipment. Please let me know what details you need."
  );

  return (
    <>
      <PageHeroBanner
        eyebrow="Contact Us"
        title="Speak With SAM KN CARGO in Mombasa"
        description={`Call our Mombasa line directly on ${config.phoneDisplay} or send a message below to discuss cargo clearance, freight coordination, or documentation questions.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        actions={
          <a
            href={`tel:${config.phoneHref}`}
            className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F2A900] px-5 py-2.5 text-sm font-bold text-[#0B2348] hover:bg-[#D99600]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {config.phoneDisplay}
          </a>
        }
      />

      <div className="relative z-10 bg-[#F2F5F9] py-12 sm:py-14">
        <div className="container-samkn grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#0B2348]">Direct Channels</h2>

              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#0B2348]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                    Telephone
                  </p>
                  <a
                    href={`tel:${config.phoneHref}`}
                    className="text-lg font-bold text-[#0B2348] hover:underline"
                  >
                    {config.phoneDisplay}
                  </a>
                </div>
              </div>

              {config.enableWhatsApp ? (
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-1 h-5 w-5 shrink-0 text-[#176B45]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                      WhatsApp
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#176B45] underline"
                    >
                      Start WhatsApp Conversation
                    </a>
                  </div>
                </div>
              ) : null}

              {config.emailAddress ? (
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#0B2348]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                      Email
                    </p>
                    <a
                      href={`mailto:${config.emailAddress}`}
                      className="text-sm font-semibold text-[#0B2348] underline"
                    >
                      {config.emailAddress}
                    </a>
                  </div>
                </div>
              ) : null}

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#0B2348]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#202A36]">
                    {config.officeAddress || config.locationLabel}
                  </p>
                </div>
              </div>

              {config.officeHours ? (
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#0B2348]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#4E5968]">
                      Office Hours
                    </p>
                    <p className="text-sm text-[#202A36]">{config.officeHours}</p>
                  </div>
                </div>
              ) : null}
            </div>

            {config.enableMapEmbed && config.officeAddress ? (
              <div className="overflow-hidden rounded-2xl border border-[#D8E0EB] bg-white">
                <iframe
                  title="SAM KN CARGO Mombasa Office Location"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    config.officeAddress
                  )}&output=embed`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                />
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-[#D8E0EB] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="mb-4 text-xl font-bold text-[#0B2348]">Send a Message</h2>
            <ContactForm config={config} />
          </div>
        </div>
      </div>
    </>
  );
}
