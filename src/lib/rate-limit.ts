import { prisma } from "./prisma";
import { rateLimitConfig } from "./config";

/**
 * Simple in-database-agnostic rate limiting using an in-memory map.
 * For production with multiple instances, replace with Redis or a DB-backed store.
 *
 * Keyed by IP + route. Returns whether the request is allowed and remaining count.
 */

type Bucket = { count: number; resetAt: number };
const store = new Map<string, Bucket>();

// Periodic cleanup to avoid unbounded growth
setInterval(() => {
  const now = Date.now();
  store.forEach((b, k) => {
    if (b.resetAt <= now) store.delete(k);
  });
}, 60_000).unref?.();

export function checkRateLimit(
  key: string,
  opts: { windowMinutes?: number; max?: number } = {}
): { allowed: boolean; remaining: number; resetAt: number } {
  const windowMs = (opts.windowMinutes ?? rateLimitConfig.windowMinutes) * 60_000;
  const max = opts.max ?? rateLimitConfig.maxSubmissions;
  const now = Date.now();
  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: max - 1, resetAt };
  }
  if (existing.count >= max) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }
  existing.count += 1;
  return { allowed: true, remaining: max - existing.count, resetAt: existing.resetAt };
}

export function rateLimitKey(ip: string, route: string): string {
  return `${ip}::${route}`;
}

/** Best-effort client IP extraction from Next.js headers. */
export function getClientIp(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "unknown";
}

/** Detect device type from user agent (coarse). */
export function getDeviceType(ua?: string | null): string {
  if (!ua) return "unknown";
  if (/tablet|ipad/i.test(ua)) return "tablet";
  if (/mobi|android|iphone/i.test(ua)) return "mobile";
  return "desktop";
}

/** Derive a friendly lead source from UTM + referrer. */
export function deriveSource(params: {
  utmSource?: string | null;
  referrer?: string | null;
}): string {
  const s = params.utmSource?.trim().toLowerCase();
  if (s) return s;
  const ref = params.referrer?.trim().toLowerCase();
  if (!ref) return "direct";
  if (ref.includes("google")) return "google";
  if (ref.includes("linkedin")) return "linkedin";
  if (ref.includes("instagram")) return "instagram";
  if (ref.includes("facebook") || ref.includes("meta")) return "meta";
  if (ref.includes("bing")) return "bing";
  if (ref.includes("twitter") || ref.includes("x.com")) return "x";
  if (ref.includes("youtube")) return "youtube";
  return "referral";
}

export function parseUtm(searchParams: URLSearchParams | Record<string, string | undefined>) {
  const get =
    searchParams instanceof URLSearchParams
      ? (k: string) => searchParams.get(k) ?? undefined
      : (k: string) => (searchParams as Record<string, string | undefined>)[k];
  return {
    utmSource: get("utm_source") || undefined,
    utmMedium: get("utm_medium") || undefined,
    utmCampaign: get("utm_campaign") || undefined,
    utmTerm: get("utm_term") || undefined,
    utmContent: get("utm_content") || undefined,
  };
}

// Re-export prisma to avoid unused import in some bundlers
export { prisma };
