import { analyticsConfig } from "./config";

/**
 * Analytics provider abstraction.
 * Tracking IDs are read from environment variables, never hard-coded.
 * The client component (Analytics.tsx) injects the appropriate script tags.
 */

export function analyticsEnabled(): boolean {
  return analyticsConfig.provider !== "none";
}

export type AnalyticsEvent =
  | "page_view"
  | "cta_click"
  | "service_selected"
  | "project_form_started"
  | "project_form_completed"
  | "contact_form_submitted"
  | "file_uploaded"
  | "phone_click"
  | "email_click"
  | "admin_login";

/**
 * Server-side event logging hook. With GA/GTM/Meta, most events are sent
 * client-side; this is a fallback/audit hook for server-side events
 * (e.g. successful form submission) and can be wired to a warehouse later.
 */
export function logServerEvent(event: AnalyticsEvent, payload?: Record<string, unknown>): void {
  if (process.env.NODE_ENV === "development") {
    console.log(`[analytics] ${event}`, payload ?? {});
  }
  // In production, forward to your warehouse/CDP here.
}

export { analyticsConfig };
