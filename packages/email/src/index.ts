import nodemailer from "nodemailer";
import {
  CARGO_TYPE_LABELS,
  SERVICE_TYPE_LABELS,
  type CargoType,
  type ServiceType,
} from "@samkn/contracts";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface QuoteNotificationPayload {
  publicReference: string;
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  serviceType: ServiceType;
  cargoType: CargoType;
  cargoDescription: string;
  origin: string;
  destination: string;
  mode: string;
  volume: string;
  expectedDate: string;
  message: string;
}

export interface ContactNotificationPayload {
  publicReference: string;
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  message: string;
}

export interface EmailConfig {
  host: string;
  port: number;
  user?: string;
  pass?: string;
  from: string;
  leadNotificationTo: string;
}

export function createMailer(config: EmailConfig) {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth:
      config.user && config.pass
        ? {
            user: config.user,
            pass: config.pass,
          }
        : undefined,
  });

  return {
    async sendQuoteLeadNotification(payload: QuoteNotificationPayload): Promise<void> {
      const serviceLabel = SERVICE_TYPE_LABELS[payload.serviceType] ?? payload.serviceType;
      const cargoLabel = CARGO_TYPE_LABELS[payload.cargoType] ?? payload.cargoType;
      const subject = `[SAM KN CARGO] New Quote Enquiry ${payload.publicReference} — ${serviceLabel}`;

      const rows: Array<[string, string]> = [
        ["Reference", payload.publicReference],
        ["Full Name", payload.fullName],
        ["Company", payload.companyName || "—"],
        ["Phone", payload.phone],
        ["Email", payload.email || "—"],
        ["Service", serviceLabel],
        ["Cargo Type", cargoLabel],
        ["Cargo Description", payload.cargoDescription],
        ["Origin", payload.origin || "Not yet confirmed"],
        ["Destination", payload.destination || "Not yet confirmed"],
        ["Mode", payload.mode],
        ["Volume / Packages", payload.volume || "—"],
        ["Expected Date", payload.expectedDate || "—"],
        ["Additional Notes", payload.message || "—"],
      ];

      const htmlRows = rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 12px;border:1px solid #d9e1ec;font-weight:600;background:#f2f5f9;color:#0b2348;width:180px;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #d9e1ec;color:#202a36;">${escapeHtml(v)}</td></tr>`
        )
        .join("");

      const html = `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#202a36;">
          <div style="background:#0b2348;color:#ffffff;padding:16px 20px;border-bottom:4px solid #f2a900;">
            <strong style="font-size:18px;">SAM KN CARGO</strong>
            <div style="font-size:13px;opacity:0.9;margin-top:4px;">New Quote Request Received</div>
          </div>
          <div style="padding:20px;background:#ffffff;border:1px solid #d9e1ec;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              ${htmlRows}
            </table>
          </div>
        </div>
      `;

      const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

      await transporter.sendMail({
        from: config.from,
        to: config.leadNotificationTo,
        subject,
        text,
        html,
      });
    },

    async sendQuoteClientAcknowledgement(payload: QuoteNotificationPayload): Promise<void> {
      if (!payload.email) return;
      const serviceLabel = SERVICE_TYPE_LABELS[payload.serviceType] ?? payload.serviceType;
      const subject = `SAM KN CARGO — Enquiry Received (${payload.publicReference})`;

      const text = [
        `Hello ${payload.fullName},`,
        "",
        `Thank you for contacting SAM KN CARGO regarding ${serviceLabel}.`,
        `Your enquiry reference number is: ${payload.publicReference}`,
        "",
        "Our operations team in Mombasa will review your shipment details and follow up with you.",
        "If your enquiry is urgent, you can call us on 0797577032.",
        "",
        "SAM KN CARGO — Mombasa, Kenya",
        "Moving Cargo, Connecting Businesses",
      ].join("\n");

      const html = `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#202a36;">
          <div style="background:#0b2348;color:#ffffff;padding:16px 20px;border-bottom:4px solid #f2a900;">
            <strong style="font-size:18px;">SAM KN CARGO</strong>
          </div>
          <div style="padding:24px;background:#ffffff;border:1px solid #d9e1ec;line-height:1.6;">
            <p>Hello ${escapeHtml(payload.fullName)},</p>
            <p>Thank you for contacting <strong>SAM KN CARGO</strong> regarding <strong>${escapeHtml(serviceLabel)}</strong>.</p>
            <p style="background:#f2f5f9;padding:12px 16px;border-left:4px solid #f2a900;">
              <strong>Reference Number:</strong> ${escapeHtml(payload.publicReference)}
            </p>
            <p>Our team in Mombasa will review your shipment details and contact you regarding the next steps.</p>
            <p>For direct telephone assistance, call <strong>0797577032</strong>.</p>
            <hr style="border:none;border-top:1px solid #d9e1ec;margin:20px 0;" />
            <p style="font-size:12px;color:#5d6875;">SAM KN CARGO • Mombasa, Kenya • Moving Cargo, Connecting Businesses</p>
          </div>
        </div>
      `;

      await transporter.sendMail({
        from: config.from,
        to: payload.email,
        subject,
        text,
        html,
      });
    },

    async sendContactLeadNotification(payload: ContactNotificationPayload): Promise<void> {
      const subject = `[SAM KN CARGO] Contact Message ${payload.publicReference} — ${payload.enquiryType}`;
      const text = [
        `Reference: ${payload.publicReference}`,
        `Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        `Email: ${payload.email || "—"}`,
        `Type: ${payload.enquiryType}`,
        `Message: ${payload.message}`,
      ].join("\n");

      await transporter.sendMail({
        from: config.from,
        to: config.leadNotificationTo,
        subject,
        text,
      });
    },
  };
}
