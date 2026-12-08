export type AnalyticsEventName =
  | "quote_form_view"
  | "quote_form_start"
  | "quote_form_error"
  | "quote_form_submit"
  | "phone_click"
  | "whatsapp_click"
  | "email_click"
  | "service_page_view"
  | "faq_expand"
  | "article_to_service_click";

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === "function") {
    gtag("event", eventName, params ?? {});
  }
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", eventName, params ?? {});
  }
}
