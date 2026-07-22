import { siteConfig } from "src/config/site";
import { campaignConfig } from "src/config/campaign";

export type AnalyticsEvent =
  | "view_landing"
  | "click_primary_cta"
  | "start_lead_form"
  | "form_error"
  | "submit_lead"
  | "click_whatsapp"
  | "click_checkout"
  | "view_thank_you";

interface AnalyticsPayload {
  event: AnalyticsEvent;
  campaign: string;
  timestamp: string;
  [key: string]: unknown;
}

/**
 * Adapter base para analytics.
 * Providers são plugáveis: GA4, GTM, Meta Pixel, RD Station, etc.
 */
export function trackEvent(
  event: AnalyticsEvent,
  extra: Record<string, unknown> = {}
): void {
  const providers = siteConfig.providers?.analytics;
  if (!providers || providers.length === 0) return;

  const payload: AnalyticsPayload = {
    event,
    campaign: campaignConfig.slug,
    timestamp: new Date().toISOString(),
    ...extra,
  };

  for (const provider of providers) {
    switch (provider.provider) {
      case "ga4":
        trackGA4(event, payload);
        break;
      case "gtm":
        trackGTM(event, payload);
        break;
      case "meta":
        trackMetaPixel(event, payload);
        break;
      default:
        break;
    }
  }
}

function trackGA4(event: string, payload: AnalyticsPayload): void {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", event, payload);
  }
}

function trackGTM(event: string, payload: AnalyticsPayload): void {
  if (typeof window !== "undefined" && (window as any).dataLayer) {
    (window as any).dataLayer.push({ event, ...payload });
  }
}

function trackMetaPixel(event: string, _payload: AnalyticsPayload): void {
  if (typeof window !== "undefined" && typeof (window as any).fbq === "function") {
    (window as any).fbq("track", event);
  }
}